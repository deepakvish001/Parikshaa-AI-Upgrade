Bus conductor ke paas bus mein baithe har rider ki age ki list hai. Depot do age windows rakhta hai, window `A` aur window `B`, aur ginti poochta hai.

**Do methods likho.**

- `between(lo, hi)` ek `Predicate<Integer>` return karta hai jo tab true hai jab age `lo` se `hi` tak ho, dono shaamil.
- `countPassing(ages, rule)` batata hai ki `ages` ki kitni entries `rule` pass karti hain. Barabar ages alag alag ginti hain.

Baaki program likha hua hai. Wo dono windows `between` se banata hai, aur "A ke bahar", "dono mein" aur "kam se kam ek mein" ko `negate`, `and` aur `or` se banata hai. Sawaalon ke beech naye riders bhi chadh sakte hain.
