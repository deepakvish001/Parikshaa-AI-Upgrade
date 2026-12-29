NumPy **array** ke axes ki ginti, shape aur size lautao.

**Axis** ginne ki ek disha hai:

- `72` jaise ek mark ka koi axis nahi: **scalar**.
- `[72, 65, 90]` ka 1 axis hai: **vector**.
- Class table, har bachche ki ek row, ke 2 axes hain: **matrix**.
- Aisi kai tables saath rakho to 3 ya zyada axes: **batch**.

Teen baatein:

- `ndim`: kitne axes hain.
- `shape`: har axis par kitni jagah, sabse bahar wala pehle. 2 rows aur 3 columns ki table ki shape `(2, 3)` hai.
- `size`: kul kitne numbers hain. $s_0$, $s_1$ aur $s_2$ jagah wale teen axes ke liye:

$$\text{size} = s_0 \cdot s_1 \cdot s_2$$

**`three_facts(a)` likho.** `a` ek NumPy array hai.

**Uska `ndim`, `shape` (tuple) aur `size` isi order me return karo.**

Scalar ki shape `()` aur size 1 hai. Khaali list `[]` ki shape `(0,)` aur size 0. Aas paas ka program arrays padhta hai aur results print karta hai.
