TD(0) se har jagah se bache minutes seekho, har move ke baad ek guess update karke.

**`learn_minutes(start, moves, alpha, gamma)` likho.** `start` pehle guesses ki 1-D integer array hai. `moves` integer array `(n, 3)` hai, jis order mein hue. Move `(s, r, z)`: jagah $s$ chhodi, $r$ minute lage, ab $z$ par. `z` = `-1` matlab trip khatam; agla move nayi trip hai.

**Us pal** ke guesses $V$ se:

$$d = r + \gamma \, V[z] - V[s]$$

Trip khatam ho to $V[z]$ 0 hai. Phir sirf $s$ ka guess badalta hai:

$$V[s] \leftarrow V[s] + \alpha \, d$$

**Aakhri move ke baad ke guesses, aur saare moves par $|d|$ ka average return karo.** Inputs ko mat badalna.
