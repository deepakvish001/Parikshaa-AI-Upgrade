Ek khet mein `n` plots ek line mein hain, shuru mein sab khaali. Fasal ko taiyaar hone se pehle kuch din paani chahiye.

**Class `Farm` likho** (aur ek fasal ke liye class `Crop`), plots ko `Crop` ke array mein rakho. Khaali plot `null` hai.

- `new Farm(int n)`.
- `int sow(int l, int r, int days)`: `l` se `r` tak ke har **khaali** plot mein `days` din wali nayi fasal lagao. Kitni lagi wo return karo. Har plot ko apni alag fasal milti hai.
- `int water(int i, int w)`: plot `i` ki fasal ko `w` din kam chahiye, `0` se neeche kabhi nahi. Abhi kitne din chahiye wo return karo, ya plot khaali ho to `-1`.
- `void swap(int i, int j)`: dono plots ka samaan aapas mein badlo, tab bhi jab ek ya dono khaali hon.
- `int harvest()`: har wo plot khaali karo jiski fasal ko `0` din chahiye. Kitni fasal li wo return karo.
- `int days(int i)`: plot `i` ki fasal ko kitne din chahiye, ya khaali ho to `-1`.

Plots `1` se numbered hain. Classes ke aas paas ka program likha hua hai.
