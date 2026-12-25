Mess manager bill ko steps ki list se badalta hai. Naya step list ke ant mein judta hai, aur aakhri step hataya ja sakta hai.

**Teen methods likho.**

- `step(kind, x)` bill `v` par ek `Function<Integer, Integer>` return karta hai: `add` se `v + x`; `off` se `v - x` par `0` se neeche kabhi nahi; `half` se `v / 2` neeche round karke (`x` use nahi hota); `cap` se `v` agar `x` se upar ho to `x`, warna `v`.
- `inOrder(steps)` ek function return karta hai jo steps ko pehle se aakhri tak chalata hai.
- `lastFirst(steps)` ek function return karta hai jo unhe aakhri se pehle tak chalata hai.

Khali list par dono functions bill ko bina badle wapas dete hain. Baaki program likha hua hai.
