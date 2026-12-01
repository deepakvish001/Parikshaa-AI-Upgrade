**"`if (m[x])` sirf padhta hai."** C++ me ye gayab `x` ko 0 ke saath insert karta hai. `count`, `find` ya `contains` use karo.

**"Hash map hamesha O(1) hai."** Sirf average me, achhi tarah failne wali keys ke saath. Agar kai keys 1 bucket share karti hain, to har operation O(n) hai, aur tests iske liye banaye ja sakte hain.

**"Map usi kram me chalta hai jisme maine keys jodi."** `unordered_map` aur `HashMap` ke liye kram tay nahi hai. Keys sort karo, ya `LinkedHashMap` ya sorted map lo.

**"Maine `equals` override kiya, to `HashSet` chalega."** Milte `hashCode` ke bina 2 barabar objects alag buckets me girte hain aur set dono rakh leta hai.

**"Rehash inserts ko O(n) bana deta hai."** 1 insert O(n) ho sakta hai, par n inserts ka kul O(n) hai: amortised O(1).
