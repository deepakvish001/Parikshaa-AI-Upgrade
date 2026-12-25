Ek mithai ki shop `k` bills rakhti hai, number 1 se. Bill mein item names hote hain, har ek ki quantity ke saath. Shuru mein har bill khaali hai.

**Class `Bill` likho:**

- `Bill()` khaali bill banata hai.
- `put(name, qty)` is bill mein item `name` ki `qty` jodta hai.
- `a + b` ek **naya** bill deta hai jisme dono ke items hain, same name ki quantities judi hui. `a` aur `b` nahi badalne chahiye, tab bhi nahi jab baad mein naya bill badle. Bill ko kisi aisi cheez se jodne par jo bill nahi hai, `TypeError` aana chahiye.
- `a == b` `True` hai jab dono bills mein same names aur same quantities hon, entry ka order kuch bhi ho.
- `str(a)` har item ke liye `name x qty` hai, names alphabetical order mein, `, ` se jude. Khaali bill `empty` hai.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `put i name qty`: `bills[i].put(name, qty)` call karke `ok` print karta hai.
- `add i j t`: `bills[t] = bills[i] + bills[j]` chalata hai aur `bills[t]` print karta hai. Teeno numbers barabar ho sakte hain.
- `show i`: `bills[i]` print karta hai.
- `same i j`: `bills[i] == bills[j]` ke liye `yes` ya `no`.
- `plus i x`: number `x` ke saath `bills[i] + x` try karta hai. `TypeError` par `cannot` print hota hai, warna `added`.
