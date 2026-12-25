Ek station par buses, carts aur trolleys hain. Har ek ko sirf zaroori add-ons milte hain, kisi bhi order mein. Program mein class `Vehicle` hai, jisme `name`, `describe()` (naam lautata hai) aur `reset()` (kuch nahi karta) hain.

**Teen mixins `Fuelled`, `Ticketed` aur `Delayed` likho.** Har ek base class leta hai aur use extend karne wali nayi class lautata hai.

- `Fuelled`: `fuel(x)` `x` litre jodta hai, 100 se upar kabhi nahi, aur ab ke litre lautata hai.
- `Ticketed`: `sell(k)` `k` seats bechta hai agar kul 40 tak rahe aur `true` lautata hai; warna ek bhi nahi bechta aur `false` lautata hai.
- `Delayed`: `late(m)` `m` minute jodta hai aur kul lautata hai.

Har mixin base ke `describe()` text ke **baad** ` fuel=L`, ` sold=S` ya ` late=M` jodta hai, aur uska `reset()` apna number 0 karta hai **aur base ka reset chalta rehne deta hai**. Har number 0 se shuru hota hai aur ek hi vehicle ka hota hai.
