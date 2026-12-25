Ek bade hospital me beds `1` se `p - 1` tak numbered hain, jahan `p` **prime** hai. Raat ki `m` nurses hain. Nurse `i` bed `b_i` se shuru karti hai. Bed `x` se wo agla bed `(x · a_i) mod p` par jaati hai, aur isi niyam se baar baar, poori raat bina ruke. (`mod` matlab bhag ke baad remainder. Yaani wo har `t = 0, 1, 2, …` ke liye `b_i · a_i^t mod p` par jaati hai.)

**Wo beds gino jin par kam se kam ek nurse jaati hai.** Jis bed par kai nurses jaati hain wo ek hi baar gina jaata hai.

Function `bedsVisited(p, a, b)` likho (Python aur C me: `beds_visited`) jo ginti lautaye.
