Ek farm apne paudhon ke numbers ko ped jaise chart par tangta hai. Naya number sabse upar se shuru hota hai. Har card par wo chhota ho to **left** aur bada ho to **right** jaata hai, jab tak khaali jagah na mile. Jab kisi paudhe ko bimari lage, to uska card **neeche latke saare cards ke saath** phaad diya jaata hai.

Har card ek `Node` hai (diya hua), aur `Node` apne do children ko `unique_ptr<Node>` se own karta hai.

**Class `Chart` likho.**

- `bool add(int x)` `x` tangta hai. Agar `x` pehle se chart par hai, to kuch nahi badalta aur `false` lautata hai.
- `int cut(int x)` card `x` aur uske neeche sab kuch hatata hai, aur batata hai ki kitne cards hate (`x` na ho to `0`). Nodes sach mein destroy hone chahiye.
- `int depth(int x)` `x` ka level deta hai: sabse upar wala card level `1`; `x` na ho to `0`.

Class ke aas paas ka program commands padhta hai aur jawab aur zinda nodes ki ginti print karta hai.
