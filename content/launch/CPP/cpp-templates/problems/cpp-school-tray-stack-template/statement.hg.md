Teacher cheezein trays mein rakhti hain. Nayi cheez **sabse upar** jaati hai, aur sirf upar wali cheez dekhi ya nikali ja sakti hai. Ek tray mein naam, do trays mein marks, aur ek mein roll numbers hain.

**Class template `Tray<T>` likho** (`std::stack` use mat karo), jisme:
- `push(x)`: `x` ko upar rakho
- `pop()`: upar wali cheez hatao
- `top()`: upar wali cheez return karo
- `isEmpty()`: andar kuch na ho to `true`
- `howMany()`: kitni cheezein hain, `int` mein

Program `pop()` aur `top()` sirf us tray par call karta hai jo khaali nahi hai. Tray ki koi fixed limit nahi hai. Tray ki copy ek alag tray hai.

Class ke aas paas ka program likha hua hai. Uski trays `Tray<string>`, do `Tray<int>`, aur `Tray<Roll>` hain. `Roll` program ka ek chhota type hai jiska default constructor nahi hai, isliye tumhari tray khud khaali `T` nahi bana sakti.
