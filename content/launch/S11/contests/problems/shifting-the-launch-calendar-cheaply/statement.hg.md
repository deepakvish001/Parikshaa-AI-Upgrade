Ek space agency apna satellite network banane ke liye `n` rockets udayegi. Rockets `1, 2, ..., n` ke order me udte hain. Rocket `i` din `a_i` par planned hai, par plan launch pad ke rules tod sakta hai, isliye naye din `x_1, ..., x_n` chunne hain.

Har `i ≥ 2` ke liye gap allowed hona chahiye: `l_i ≤ x_i - x_{i-1} ≤ r_i`. Naya din koi bhi integer ho sakta hai, negative bhi.

Rocket `i` ko aage (baad me) sarkane ka kharcha har din `p_i` hai. Pehle laane ka kharcha har din `q_i` hai. Yaani `x_i > a_i` ho to `p_i · (x_i - a_i)`, warna `q_i · (a_i - x_i)`.

**Sabse kam total kharcha nikaalo.**

Function `cheapest_calendar(a, p, q, l, r)` likho jo ye lautaye.
