Ek trolley `T` turns chalti hai aur phir band. Sabse zyada expected kamai aur har turn aur spot ka best move nikaalo.

**`plan_until_close(P, R, crowd, closing, gamma)` likho.** `P` `(S, A, S)`: spot `s` par move `a`, chance `P[s, a, s2]` se `s2` par le jaata hai. `R` `(S, A)`, `crowd` length `T`, `closing` length `S`. Turns 0 se numbered hain.

Turn `t` mein move se `crowd[t] * R[s, a]` rupees milte hain. Aakhri turn ke baad jis spot `s` par ho wo ek baar `closing[s]` deta hai (negative bhi ho sakta hai). Ek turn baad ka paisa `gamma` guna gina jaata hai, aur `gamma` 1 ho sakta hai. $V_T(s) = \text{closing}(s)$ ke saath:

$$V_t(s) = \max_a \Big( \text{crowd}_t \cdot R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V_{t+1}(s_2) \Big)$$

**Do cheezein return karo:** turn 0 ki shuruaat ke best totals, length `S` ka array; aur whole numbers ki table `(T, S)` jiski row `t` mein turn `t` ke har spot ka best move ho. Best se 0.000001 ke andar wale moves mein sabse chhota number lo. Inputs ko mat badalna.
