Beds `1` se `p - 1` tak numbered hain, jahan `p` **prime** hai. `m` nurses hain. Nurse `i` bed `b_i` se shuru karti hai, aur bed `x` se agle bed `(x · a_i) mod p` par jaati hai, baar baar bina ruke. (`mod` matlab bhag ke baad remainder.) Yaani wo har `t = 0, 1, 2, …` ke liye `b_i · a_i^t mod p` par jaati hai.

**Wo beds gino jin par kam se kam ek nurse jaati hai.** Kai nurses wala bed ek hi baar gino.

Function `bedsVisited(p, a, b)` likho (Python aur C me: `beds_visited`) jo ginti lautaye.
