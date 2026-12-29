**`WorkerPool` class likho**: threads ki ek fixed crew jo jobs ki poori list karti hai aur results list ke kram mein deti hai, chahe koi bhi job pehle khatam ho.

- `WorkerPool(workers)` `workers` threads wala pool banata hai. Poori zindagi pool sirf inhi threads mein jobs chalata hai.
- `run(jobs)` bina argument wale functions ki list leta hai, har ek ko ek baar call karta hai, aur sab khatam hone par lautata hai. Jobs list ke kram mein shuru hoti hain, aur jitne worker free hain utni ek saath chalti hain. Wo ek list deta hai jisme har job ka ek pair hai, **`jobs` ke kram mein**:
  - `(True, value)`, jahan `value` wo hai jo job ne return kiya,
  - `(False, error)`, jahan `error` wo exception hai jo job ne di. Aisi job na baaki jobs ko rokti hai na pool ko.
- `close()` threads ko khatam karta hai aur sabke khatam hone par lautata hai. Doosra `close()` kuch nahi karta. Band hone ke baad `run` `RuntimeError` deta hai.

Khaali list ka jawab khaali list hai. Ek pool kai lists ke liye hai, aur do thread ek saath `run` call kar sakte hain: har ek ko apni list ke results milte hain. `run` chalte waqt koi `close()` call nahi karta.

Standard library istemal kar sakte ho. Class ke aas paas ka program likha hua hai. Uski kuch jobs kisi aur job ke khatam hone ka wait karti hain, isliye jo pool ek ke baad ek job karta hai wo kabhi khatam nahi hoga; tab program `STUCK` print karta hai.
