Ek school marks ko NumPy **arrays** mein rakhta hai. Array matlab numbers ka ek dibba, jisme sab kram se rakhe hain. Jis bhi disha mein aap gin sakte ho, use **axis** kehte hain.

- Ek akela mark, jaise `72`, ki koi axis nahi hoti. Ye **scalar** hai.
- Ek bachche ke marks, `[72, 65, 90]`, ki 1 axis hai. Ye **vector** hai.
- Class ki table, har bachche ki ek row, ki 2 axis hain. Ye **matrix** hai.
- Ek jaisi kai tables ek saath rakho to 3 ya zyada axis hoti hain. Ye **batch** hai.

Teen baatein kisi bhi array ko bata deti hain:

- `ndim`: usme kitni axis hain.
- `shape`: har axis mein kitni jagah hain, sabse bahar wali axis pehle. 2 rows aur 3 columns ki table ka shape `(2, 3)` hai.
- `size`: usme kul kitne numbers hain. Teen axis ho, jinme $s_0$, $s_1$ aur $s_2$ jagah hain, to:

$$\text{size} = s_0 \cdot s_1 \cdot s_2$$

**`three_facts(a)` likho.** `a` ek NumPy array hai. Uska `ndim`, uska `shape` (ek tuple) aur uska `size` isi kram mein return karo.

Scalar ka shape `()` aur size 1 hota hai. Khaali list `[]` ka shape `(0,)` aur size 0 hota hai. Function ke aas paas ka program arrays padhta hai aur result print karta hai.
