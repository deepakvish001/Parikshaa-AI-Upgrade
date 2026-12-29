Har query `(l, r)` ke liye wo clean stretches gino jo poori tarah din `l` se `r` ke andar hain.

- Puppy ka wazan `n` din tak roz ek baar liya gaya; din `i` par `w_i` tha.
- Din `i` se `j` (`i ≤ j`) **clean stretch** hai agar **usme koi din, din `i` se halka nahi** aur **koi din, din `j` se bhaari nahi**.
- Barabar wazan chalte hain, aur akela din hamesha clean stretch hai.
- `q` queries hain. Wo pairs `(i, j)` gino jahan `l ≤ i ≤ j ≤ r` ho aur stretch clean ho.

Function `countRecoveries(w, queries)` likho (Python aur C me: `count_recoveries`). **Queries ke order me jawab return karo.**
