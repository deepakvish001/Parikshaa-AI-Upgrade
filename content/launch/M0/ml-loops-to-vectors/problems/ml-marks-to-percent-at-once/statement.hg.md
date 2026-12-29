Har bachche ke marks ko percent me badlo, bonus jodo, aur 100 par rok do.

Bachche `i` ko `out_of[i]` me se `got[i]` marks mile. Final percent hai

$$p_i = \min\left(100,\ 100 \cdot \frac{got_i}{out_i} + bonus\right)$$

jahan $got_i$ `got[i]` hai aur $out_i$ `out_of[i]`.

**Naya word: elementwise.** Poore NumPy **arrays** par math karo to wo jagah dar jagah hota hai, loop ki zarurat nahi:

- `np.array([2, 5]) * 10` deta hai `[20, 50]`.
- `np.array([6, 8]) / np.array([3, 2])` deta hai `[2, 4]`.

**`percent_marks(got, out_of, bonus)` likho.** `got` aur `out_of` me `n` numbers ke arrays hain, aur `bonus` ek number hai.

**`n` final percents ka array usi order me return karo.** Aas paas ka program cases padhta hai aur results print karta hai.
