Readings ki kai rows ke liye step activation wale ek neuron ka yes/no output nikaalo.

Pehle row ka score hai

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

jahan $x_j$ reading hai, $w_j$ uska weight aur $b$ bias. Phir **step** activation $z \ge 0$ par `1` (khulo) aur $z < 0$ par `0` (band) deta hai.

**`door_opens(X, w, b)` likho.** `X` ka shape `(n, d)` hai, har moment ki ek row. `w` ka shape `(d,)` hai aur `b` ek number. Sab whole numbers hain.

**Return karo** `(n,)` shape ka array jisme har moment ke liye `1` ya `0` ho, aur darwaza kitni baar khula.
