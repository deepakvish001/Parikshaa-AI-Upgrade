Film set par assistant ek hi method naam `call` se logon ko bulata hai, par alag alag kism ki values ke liye. Har version alag note likhta hai.

**Class `CallSheet` likho jisme `call` naam ke static methods hon, sab `String` return karein, taaki:**

- primitive type `byte`, `short`, `char` ya `int` ki value par `int:v` mile;
- primitive type `long` ki value par `long:v` mile;
- `Integer` object par `box:v` mile;
- koi aur akela object (`Long`, `Character`, `String`, ...) ho to `obj:v` mile;
- **zero** `int` values, **do ya zyada** `int` values, ya kisi bhi length ka `int[]` array dene par `group:c:s` mile, jahan `c` numbers ki ginti hai aur `s` unka sum.

Yahan `v` wahi value hai jaise Java use text se jodta hai; jo `char` `int:` mein jaata hai wo apna code number dikhata hai. Sum `int` mein na samaye aisa ho sakta hai.

Input padhne, types badalne aur `call` karne wala program likha hua hai.
