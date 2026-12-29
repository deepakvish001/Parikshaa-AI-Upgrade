Tay karo ki daily series ka mean ek baar badla ya nahi, aur kis din.

**`roller_change(x, least, price)` likho.** `x` `n` dinon ka 1-D float array hai.

- **Kuch nahi badla:** ek mean; cost = usse squared gaps ka jod.
- **Din $k$ par badla:** din 1 se $k - 1$ ka apna mean, din $k$ se $n$ ka apna; cost = har hisse ke mean se squared gaps ka jod, **plus `price`**. Dono hisson mein kam se kam `least` din.

**`day, before, after` return karo:**

- sabse sasta change "kuch nahi badla" se **kam** cost ka ho to: uska din $k$ (1 se) aur do means;
- warna, ya kisi din par dono taraf kaafi din na bachein: din `0` aur saare dinon ka mean do baar.

`0.000001` tak alag costs barabar. Barabar changes mein **sabse pehla** din lo; change sirf "kuch nahi badla" ke barabar ho to kuch nahi badla. Inputs ko mat badalna.
