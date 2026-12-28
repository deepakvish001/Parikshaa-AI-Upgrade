Class ki ek table ka shape `(3, 5)` hai: 3 bachche aur 5 subjects. **Axis** matlab table ki ek disha. Axis 0 bachchon par chalti hai, axis 1 subjects par.

**Axis ke saath sum** karne ka matlab: us axis ki saari jagah jod do, taaki wo ek ban jaayein. Wo axis mud kar gayab ho jaati hai.

- Axis 0 ke saath sum: bachche jud jaate hain. 5 totals bachte hain, har subject ka ek. Naya shape `(5,)` hai.
- Axis 1 ke saath sum: subjects jud jaate hain. 3 totals bachte hain, har bachche ka ek. Naya shape `(3,)` hai.

NumPy ke do aur niyam:

- **Negative axis** peeche se ginti hai: `-1` aakhri axis hai, `-2` usse pehle wali.
- `keepdims=True` ho to mudi hui axis hatti nahi. Wo 1 jagah ke saath rehti hai: `(3, 5)` ka axis 0 ke saath sum `(1, 5)` ban jaata hai.

**`shape_after_sum(shape, axis, keep)` likho.** `shape` poore numbers ka tuple hai, `axis` ek poora number hai, aur `keep` `True` ya `False` hai (`keepdims` ki value). Sum ka shape tuple ke roop mein return karo. Agar ek hi axis thi aur wo bhi gayab ho jaaye, to jawab `()` hai.

Aapko sirf shape milta hai, numbers nahi. Inmein se kuch tables kisi bhi computer ke liye bahut badi hongi, isliye unhe banana mat. Function ke aas paas ka program cases padhta hai aur result print karta hai.
