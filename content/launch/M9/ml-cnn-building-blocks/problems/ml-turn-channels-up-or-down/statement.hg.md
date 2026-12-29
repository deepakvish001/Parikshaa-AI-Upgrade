Channel averages se har photo ke har channel ka apna gate nikaalo.

`maps` $(N, C, H, W)$ hai. **Har photo ke apne gates:**

1. $z_c$ channel $c$ ke saare $H \cdot W$ numbers ka mean hai.
2. $r$ outputs wali patli layer: $h = \max(0, \; W_1 z + b_1)$.
3. Wapas $C$ numbers: $u = W_2 h + b_2$.
4. Channel $c$ ka gate:

$$g_c = \frac{1}{1 + e^{-u_c}}$$

Channel $c$ ka har number $g_c$ se multiply hota hai. `W1` $(r, C)$, `W2` $(C, r)$, `b1` mein $r$ numbers, `b2` mein $C$.

Ye bhi batao ki photo ke gates kitne band hain ($\ln$ natural log):

$$\text{shut} = -\frac{1}{C} \sum_{c} \ln g_c$$

**`turn_knobs(maps, W1, b1, W2, b2)` likho.** Naye maps (`maps` ke shape ke) aur `shut`, shape $(N,)$, return karo. Inputs ko mat badalna.

$u_c$ 0 ke dono taraf billions aur zyada ho sakta hai. Asli `shut` hamesha finite hai, aur tumhara jawab bhi hona chahiye.
