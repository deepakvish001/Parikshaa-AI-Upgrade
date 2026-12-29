Rack A me lambai `a[i]` wali `n` rails hain, rack B me lambai `b[j]` wali `m` rails. **Pair** matlab dono rack se ek-ek rail, yaani kul `n · m` pairs. Pair ka **cut** `gcd(a[i], b[j])` hai: sabse lambi piece jisse dono rails bina bache kat jaayein.

Saare cuts ko bade se chhote order me likho, repeats ke saath. **Har query `k` ke liye is order ka k-va cut batao** (`k = 1` sabse bada hai).

Function `kthLargest(a, b, ks)` likho (Python aur C me: `kth_largest`) jo jawab queries ke order me lautaye.
