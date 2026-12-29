Chhote autograd engine mein teen operations unke backward pass ke saath jodo.

`Entry` mein `value`, `slope` (ye entry badle to final result kitni tezi se badalta hai), `parents` aur `push` function hota hai. `push` entry ka apna slope, local derivative se multiply karke, har parent ke `slope` mein jodta hai. `+` aur `*` starter mein taiyaar hain.

**`Entry` ke ye teen methods poore karo**, har ek apne `value`, `parents` aur `push` wala naya `Entry` return kare:

- `a ** p`, jahan `p` plain number hai, entry nahi: value $a^p$ hai. Yahan $0^0 = 1$. Power 0 constant 1 deti hai, to har `a` ke liye local derivative 0 hai, `a = 0` par bhi.
- `a.tanh()`: value $\tanh(a) = \frac{e^a - e^{-a}}{e^a + e^{-a}}$ hai, -1 se 1 tak ki curve.
- `a.exp()`: value $e^a$ hai.

Tumhari class ke aas paas ka program ek **tape** chalata hai, har line par ek operation, 0 se numbered. Wo aakhri line ka slope 1 karta hai, aakhri line se pehli tak har `push` ek baar call karta hai, aur aakhri value aur saare leaves ke slopes print karta hai. Inputs bahut door ke ho sakte hain: `tanh` ko 100000 aur `exp` ko -2000, aur wahan kuch crash nahi hona chahiye.
