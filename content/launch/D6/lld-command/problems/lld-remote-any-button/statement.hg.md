**`TurnOn`, `TurnOff` aur `Remote` classes likho**, taaki remote ka koi bhi button koi bhi kaam rakh sake.

Do interface diye hue hain. `Lamp` mein `on()` aur `off()` hain. `Command` mein ek method hai, `run()`, jo kaam karta hai.

- `TurnOn(lamp)`: ek command. Har `run()` `lamp.on()` ko ek baar call karta hai.
- `TurnOff(lamp)`: ek command. Har `run()` `lamp.off()` ko ek baar call karta hai.
- `Remote(size)`: iske button `1` se `size` tak hain, shuru mein sab khaali.
  - `program(button, command)` command ko button par rakhta hai aur `true` return karta hai. Pehle se koi command ho to uski jagah nayi aa jaati hai. Aisa button remote mein na ho to `false` return hota hai aur kuch nahi badalta.
  - `press(button)` button ki command ko ek baar chalata hai aur `true` return karta hai. Button khaali ho ya ho hi nahi, to `false`.

Button par command rakhne se wo chalti nahi. Command apne button par rehti hai, isliye use baar baar daba sakte ho.

Tumhari classes ke aas paas ke program ke paas apni ek teesri command hai, `Louder`, aur wo use bhi tumhare buttons par rakhta hai. Wo ek saath do remote bhi chalata hai. Lamps har call ek diary mein likhte hain, aur program use print karta hai.
