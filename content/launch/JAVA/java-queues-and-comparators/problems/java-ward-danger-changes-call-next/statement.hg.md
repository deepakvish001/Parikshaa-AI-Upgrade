Emergency ward har wait karte patient ka danger score rakhta hai. Wait ke dauraan score badalta rehta hai.

**Class `Ward` likho** chaar methods ke saath.
- `void arrive(int id, int score)`: patient `id` wait karne lagta hai. Program ise tabhi call karta hai jab `id` wait nahi kar raha.
- `void change(int id, int delta)`: `id` ke score mein `delta` jodo.
- `void leave(int id)`: `id` ghar chala jaata hai.
- `int call()`: **sabse zyada score** wala patient wait karna band karta hai; uski id return karo, ya koi na ho to `-1`.

Jo id wait nahi kar rahi us par `change` aur `leave` kuch nahi karte. Score barabar ho to **pehle aaya hua** bulao; change se arrival time nahi badalta. Jise bulaaya gaya ya jo chala gaya wo phir aa sakta hai, naye arrival ki tarah. Score negative ya bahut bada ho sakta hai.
