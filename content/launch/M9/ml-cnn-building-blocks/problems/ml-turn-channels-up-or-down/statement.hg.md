Shaadi ke hall mein sound sambhalne wala insaan pehle poora hall sunta hai aur phir har mic ko tez ya dheema karta hai. Network ke andar ek chhota block photo ke channels ke saath yahi karta hai.

Photos ek array `maps` hain jiska shape $(N, C, H, W)$ hai: photo, channel, row, column. **Har photo ke apne knobs hote hain**, har channel ke liye ek, in steps se:

1. Suno: $z_c$ is photo ke channel $c$ ke saare $H \cdot W$ numbers ka mean hai.
2. $r$ outputs wali ek patli layer: $h = \max(0, \; W_1 z + b_1)$, number dar number.
3. Wapas $C$ numbers tak ek layer: $u = W_2 h + b_2$.
4. Channel $c$ ka knob 0 aur 1 ke beech ka ek number hai:

$$g_c = \frac{1}{1 + e^{-u_c}}$$

Phir channel $c$ ka har number $g_c$ se multiply hota hai. `W1` ka shape $(r, C)$ hai, `W2` ka shape $(C, r)$ hai, `b1` mein $r$ numbers hain aur `b2` mein $C$.

Team ye bhi dekhti hai ki ek photo ke knobs kitne band hain. $\ln$ natural logarithm hai:

$$\text{shut} = -\frac{1}{C} \sum_{c} \ln g_c$$

**`turn_knobs(maps, W1, b1, W2, b2)` likho.** Do arrays return karo: naye maps, `maps` jaise shape mein, aur `shut`, har photo ke liye ek number, shape $(N,)$. Inputs ko mat badalna.

Numbers $u_c$ 0 ke dono taraf billions jitne ya aur bade ho sakte hain. Asli `shut` hamesha ek aam finite number hota hai, aur tumhara jawab bhi waisa hi hona chahiye. Function ke aas paas ka program cases padhta hai aur result print karta hai.
