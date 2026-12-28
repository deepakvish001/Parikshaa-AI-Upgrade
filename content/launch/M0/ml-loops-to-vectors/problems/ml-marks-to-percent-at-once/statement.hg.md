Ek class ne test diya, par sabka paper ek jaisa nahi tha. Bachcha number `i` ke `got[i]` marks aaye, aur uska paper `out_of[i]` marks ka tha. Teacher ko har bachche ka **percent** chahiye, aur phir wo har percent mein same `bonus` jodti hai. Koi percent 100 se upar nahi ja sakta.

$$p_i = \min\left(100,\ 100 \cdot \frac{got_i}{out_i} + bonus\right)$$

Yahan $p_i$ bachche $i$ ka final percent hai, $got_i$ matlab `got[i]` aur $out_i$ matlab `out_of[i]`.

**Naya shabd: elementwise.** **Array** NumPy ki numbers ki list hai. Poore arrays par hisaab karo to NumPy use jagah-jagah karta hai, sab jagah ek saath. Isi ko elementwise kaam kehte hain, aur loop ki zaroorat nahi hoti:

- `np.array([2, 5]) * 10` deta hai `[20, 50]`: ek number har jagah se milta hai.
- `np.array([6, 8]) / np.array([3, 2])` deta hai `[2, 4]`: pehla pehle se, doosra doosre se.

**`percent_marks(got, out_of, bonus)` likho.** `got` aur `out_of` arrays hain, dono mein `n` numbers, aur `bonus` ek number hai. `n` final percents ka array return karo, usi kram mein.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
