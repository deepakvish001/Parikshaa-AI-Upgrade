Sirf plus aur times se bas seedhe saade models bante hain. Neuron apne input ko modta bhi hai, isliye hamare chhote engine ko teen mude hue operations chahiye.

Ek `Entry` ke paas `value`, `slope` (is entry ke badalne par aakhri result kitni tezi se badalta hai), uske `parents` aur ek function `push` hota hai, jo entry ka apna slope, local derivative se guna karke, har parent ke `slope` mein jodta hai. `+` aur `*` starter mein taiyaar hain.

**`Entry` ke ye teen methods poore karo**, har ek nayi `Entry` return kare jisme `value`, `parents` aur `push` ho:

- `a ** p`, jahan `p` seedha number hai, entry nahi: value $a^p$ hai. Yahan $0^0 = 1$. Power 0 hamesha constant 1 deti hai, isliye har `a` ke liye local derivative 0 hai, `a = 0` par bhi.
- `a.tanh()`: value $\tanh(a) = \frac{e^a - e^{-a}}{e^a + e^{-a}}$ hai, ek curve jo -1 se 1 tak jaati hai.
- `a.exp()`: value $e^a$ hai.

Class ke aas paas ka program ek **tape** chalata hai, har line par ek operation, ginti 0 se. Wo aakhri line ka slope 1 rakhta hai, aakhri line se pehli tak har `push` ko ek baar bulata hai, aur aakhri value aur saari leaves ke slopes print karta hai. Inputs bahut door ke ho sakte hain: `tanh` ko 100000 mil sakta hai aur `exp` ko -2000, aur wahan kuch bhi crash nahi hona chahiye.
