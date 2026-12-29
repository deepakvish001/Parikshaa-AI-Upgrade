Class template `Tray<T>` likho, ek stack (`std::stack` use mat karo):

- `push(x)`: `x` sabse upar rakho;
- `pop()`: upar wali cheez hatao;
- `top()`: upar wali cheez lautaao;
- `isEmpty()`: andar kuch na ho to `true`;
- `howMany()`: cheezon ki ginti, `int` mein.

`pop()` aur `top()` sirf bhari tray par call hote hain. Tray ki koi fixed limit nahi. Tray ki copy alag tray hai.

Program `Tray<string>`, do `Tray<int>` aur `Tray<Roll>` use karta hai. `Roll` mein default constructor nahi, to tumhari tray khud khaali `T` nahi bana sakti.
