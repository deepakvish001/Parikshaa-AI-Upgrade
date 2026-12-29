Saare numbers **modulo** `p = 998244353` hain. List `c` di gayi hai jahan har `k < n` ke liye `c[k] = a[0]·a[k] + a[1]·a[k-1] + … + a[k]·a[0]` modulo `p`, kisi anjaan list `a` ke liye.

**Aisi list `a[0..n-1]` dhoondho, har value `0` se `p-1` tak, jisse theek yahi list `c` bane.** Kai hon to lexicographically sabse chhoti lo: sabse chhota `a[0]`, unme sabse chhota `a[1]`, aur aise aage. Koi na ho to batao.

Function `recoverShelf(c)` likho (Python me: `recover_shelf`) jo list `a` lautaye, ya na ho to khaali list. C me `recover_shelf(n, c, a)`: `a` bharo aur `1` lautao, warna `0`.
