import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Home from '../pages/Home';
import Carts from '../pages/Carts';

const Stack = createNativeStackNavigator();

export default function Routes() {
    return(
        <Stack.Navigator>
            <Stack.Screen
                name="Home"
                component={Home}
                options={{
                    headerShown: false
}}
            />

            <Stack.Screen
                name="Carts"
                component={Carts}
                options={{
                    headerTitle: "Meu carrinho"
}}
            />
        </Stack.Navigator>
    )
}