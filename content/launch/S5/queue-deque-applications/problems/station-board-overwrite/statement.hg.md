Board ki memory me ring me theek `n` slots hain. `q` commands process karo:

- `A x`: train `x` ko naye number ki tarah rakho. `n` pehle se hon to **sabse purana** overwrite hokar kho jaata hai;
- `D`: sabse purana number hatao. Jawab wo number, ya `EMPTY`;
- `G k`: `k`-th sabse purane ko (`k = 1` sabse purana) bina hataaye dekho. Jawab wo, ya `k` se kam hon to `NONE`.

**Har `D` aur `G` ka jawab print karo. Ant me saare rakhe numbers purane se naye print karo, ya `EMPTY`.**

Circular buffer banao: size `n` ka array `slots`, sabse purane ka slot `front`, aur ginti `count`. `addNumber(x)`, `dropOldest()` (sabse purana hata kar lautaaye, ya `-1`) aur `kthOldest(k)` (wo number, ya `-1`) likho. Python aur C me naam `add_number`, `drop_oldest` aur `kth_oldest` hain. Train numbers kam se kam 1 hain, isliye `-1` kabhi asli number nahi hota. Har command `O(1)` ka ho: array shift mat karo.
