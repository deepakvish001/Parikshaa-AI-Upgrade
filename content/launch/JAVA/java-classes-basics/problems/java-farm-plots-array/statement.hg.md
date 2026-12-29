Class `Farm` (aur ek crop ke liye class `Crop`) likho, `n` plots `Crop` ki array mein. Khaali plot `null`. Plots `1` se numbered, shuru mein sab khaali.

- `new Farm(int n)`.
- `int sow(int l, int r, int days)`: `l` se `r` tak har **khaali** plot mein naya crop daalo jise `days` din paani chahiye. Kitne boye wo lautaao. Har plot ka apna crop.
- `int water(int i, int w)`: plot `i` ke crop ko `w` din kam chahiye, `0` se neeche nahi. Bache din lautaao, khaali ho to `-1`.
- `void swap(int i, int j)`: do plots ki cheezein badlo, ek ya dono khaali hon tab bhi.
- `int harvest()`: `0` din wale har plot ko khaali karo. Kitne crops liye wo lautaao.
- `int days(int i)`: plot `i` ke crop ko kitne din chahiye, khaali ho to `-1`.

Baaki likha hua hai.
