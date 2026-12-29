MDP par policy iteration chalao, aur habit tabhi badlo jab koi move saaf taur par behtar ho.

**`improve_habits(P, R, gamma, start)` likho.** `P` `(S, A, S)`, `R` `(S, A)`, `start` `S` whole numbers: har jagah ki pehli habit (move). Jagah `s` mein move `a` `R[s, a]` rupees deta hai aur chance `P[s, a, s2]` se `s2` par le jaata hai. Ek step baad ka paisa `gamma` guna gina jaata hai. Habit $h_s$ ke saath:

$$V(s) = R(s, h_s) + \gamma \sum_{s_2} P(s, h_s, s_2)\, V(s_2)$$

jahan $\gamma$ = `gamma`. Ek **round**:

1. Abhi ki habits ke saath har jagah ka exact $V$ nikaalo.
2. Har jagah aur move ke liye, wo move **ek baar** karke phir abhi ki habits follow karne ki keemat nikaalo.
3. Har jagah habit tabhi badlo jab koi move abhi wale se **0.0000001 se zyada** behtar ho. Nayi habit best move hai; best se 0.0000001 ke andar wale moves mein sabse chhota number. Saari jagahein ek saath badalti hain.

Pehle aise round ke baad ruko jisme koi habit na badle; wo round bhi gina jaata hai.

**Rounds ki ginti, aakhri habits aur unki keemat `V` return karo.** Inputs ko mat badalna.
