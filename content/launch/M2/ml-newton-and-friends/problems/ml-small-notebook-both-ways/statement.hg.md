Ek rescue drone `d` coordinates wale pahaadi naksha par sabse neeche point ki taraf udta hai. Har move ke baad use ek pair pata hota hai: $s$, uski jagah ka badlaav, aur $y$, slope ka badlaav. Uski chip chhoti hai, isliye wo zyada se zyada `m` pairs ki ek **notebook** rakhta hai.

Naya pair tabhi **rakha** jaata hai jab $s^\top y > 0.1 \, \|s\| \, \|y\|$ ho. Jo pair nahi rakha gaya, wo notebook ko bilkul waisa hi chhodta hai. Rakhe gaye pair se notebook `m` se lambi ho jaaye, to usme ka sabse purana pair phenk diya jaata hai.

Notebook ek `d` by `d` table $H$ ki jagah leti hai. Usme koi pair na ho to $H$ identity hai. Nahi to sabse naya pair lo aur yahan se shuru karo

$$H_0 = \frac{s^\top y}{y^\top y} \, I$$

Phir notebook ke saare pairs par sabse purane se sabse naye tak jao. Har pair table ko ek baar badalta hai:

$$H \leftarrow V H V^\top + \frac{s s^\top}{s^\top y}, \qquad V = I - \frac{s y^\top}{s^\top y}$$

Drone do tarah ke sawaal poochhta hai. "Kis taraf?" ek slope $g$ deta hai aur $-H g$ chahta hai. "Kitna mod?" ek move $v$ deta hai aur wo vector $u$ chahta hai jisme $H u = v$ ho, yaani move $v$ ke baad notebook slope mein kitna badlaav maanti hai.

**Class `Notebook(d, m)` likho** jisme ye methods hon: `add(s, y)`, jo kuch return nahi karta, `which_way(g)` aur `what_bend(v)`, jo dono shape `(d,)` ka float array return karte hain. Saare arguments shape `(d,)` ke float arrays hain; unhe mat badalna. `d` 20000 tak jaata hai, jahan poori table 3.2 GB leti; judge 256 MB deta hai.
