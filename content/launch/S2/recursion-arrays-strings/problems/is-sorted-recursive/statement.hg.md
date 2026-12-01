Sports day par PT teacher, Kaur madam, students ko height ke hisaab se line me lagaati hain, sabse chhota pehle. Photo se pehle wo baayein se line ke saath chalti hain aur padosiyon ki har jodi jaanchti hain. Ek jaisi height ke do students kisi bhi kram me bagal me khade ho sakte hain; wo bhi theek hai. Line sirf wahan galat hai jahan koi student apne daayein wale se **lamba** ho.

Tumhe students ki `t` lines milti hain, heights ke arrays `a[0], a[1], ..., a[n - 1]` ki tarah. Har array ke liye:

- Agar `0` se `n - 2` tak har `i` ke liye `a[i] ≤ a[i + 1]` (array **non-decreasing** hai), to `SORTED` print karo.
- Warna, **pehla index `i` print karo jahan `a[i] > a[i + 1]`**: pehli jagah jahan teacher rukti hain.

Ek value wala array `SORTED` hai.

Jaanch ke liye ek recursive function likho, koi loop nahi:

- `firstDrop(a, i)` pehla index `j ≥ i` lautata hai jahan `a[j] > a[j + 1]`, ya `-1` agar aisa koi nahi.
- Array ko reference se bhejo aur sirf index `i` aage badhao. Har array ki jaanch `firstDrop(a, 0)` se shuru hoti hai.
- Daayein end par dhyaan do: aakhri jodi `(n - 2, n - 1)` hai. `a[n]` hota hi nahi.

Har array me zyada se zyada 5000 values hain, to recursion zyada se zyada 5000 calls gehri jaati hai.
