Array ki shape di hai; ek axis par sum karne ke baad ki shape lautao.

**Axis** array ki ek disha hai. **Axis par sum** uski saari jagahon ko jod kar ek bana deta hai. Shape `(3, 5)` wali table (3 bachche, 5 subjects) ke liye:

- Axis 0 par sum: 5 totals bachte hain, shape `(5,)`.
- Axis 1 par sum: 3 totals bachte hain, shape `(3,)`.

NumPy ke do aur niyam:

- **Negative axis** end se ginta hai: `-1` aakhri axis, `-2` usse pehle wala.
- `keepdims=True` ke saath muda hua axis 1 jagah ke saath rehta hai: `(3, 5)` ko axis 0 par sum karo to `(1, 5)`.

**`shape_after_sum(shape, axis, keep)` likho.** `shape` poore numbers ka tuple hai, `axis` poora number, aur `keep` `True` ya `False` (`keepdims` ki value).

**Sum ki shape tuple ke roop me return karo.** Eklauta axis mud jaaye to jawab `()` hai.

Tumhe sirf shape milti hai. Kuch arrays kisi bhi computer ke liye bahut bade honge, to unhe banana mat. Aas paas ka program cases padhta hai aur results print karta hai.
