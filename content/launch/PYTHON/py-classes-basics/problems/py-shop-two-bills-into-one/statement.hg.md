Aisi bill class likho jise operators se jod aur compare kiya ja sake.

**Class `Bill` likho:**

- `Bill()` khaali bill banata hai.
- `put(name, qty)` is bill me item `name` ki `qty` jodta hai.
- `a + b` ek **naya** bill deta hai jisme dono ke items hain, same name ki quantities judi hui. `a` aur `b` nahi badalne chahiye, tab bhi nahi jab baad me naya bill badle. Bill ko kisi aisi cheez se jodne par jo bill nahi hai, `TypeError` aana chahiye.
- `a == b` `True` hai jab dono bills me same names aur same quantities hon, entry ka order kuch bhi ho.
- `str(a)` har item ke liye `name x qty` hai, names alphabetical order me, `, ` se jude. Khaali bill `empty` hai.

Program `k` bills rakhta hai, shuru me sab khaali. Number 1 se. Wo `q` commands chalata hai:

- `put i name qty`: `bills[i].put(name, qty)` call karke `ok` print karta hai.
- `add i j t`: `bills[t] = bills[i] + bills[j]` chalata hai aur `bills[t]` print karta hai. Teeno numbers barabar ho sakte hain.
- `show i`: `bills[i]` print karta hai.
- `same i j`: `bills[i] == bills[j]` ke liye `yes` ya `no`.
- `plus i x`: number `x` ke saath `bills[i] + x` try karta hai. `TypeError` par `cannot` print hota hai, warna `added`.
