Pune ki ek library me ek register `a` tha: har weight class `k` (`0` se `n-1`) ke liye us class ki kitabon ki ginti `a[k]`. Register kho gaya hai. Saare numbers **modulo** `p = 998244353` rakhe gaye the (yaani `p` se divide karne ke baad ka remainder).

Ek list bach gayi. Har `k < n` ke liye `c[k]` un ordered pairs (pehli kitab, doosri kitab) ko ginta hai jinki classes ka jod `k` hai, yaani `c[k] = a[0]·a[k] + a[1]·a[k-1] + … + a[k]·a[0]` modulo `p`.

**Aisa register `a[0..n-1]` dhoondo, har value `0` se `p-1` tak, jisse theek yahi list `c` bane.** Agar kai register aisa karte hain, to lexicographically sabse chhota lo: sabse chhota `a[0]`, unme sabse chhota `a[1]`, aur aise aage. Agar koi register nahi banta, to batao.

Function `recoverShelf(c)` likho (Python me: `recover_shelf`) jo register lautaye, ya register na ho to khaali list. C me `recover_shelf(n, c, a)`: `a` bharo aur `1` lautao, warna `0`.
