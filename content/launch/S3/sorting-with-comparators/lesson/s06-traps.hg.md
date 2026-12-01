Comparator ko ek asli kram batana chahiye: C++ me **strict weak ordering**, Java me `compare` ka **general contract**. Saadi bhasha me:

| Niyam | C++ roop | Java roop |
|---|---|---|
| Koi apne aap se pehle nahi aata | `cmp(a, a)` `false` hai | `compare(a, a) == 0` |
| 2 items dono pehle nahi aa sakte | `cmp(a, b)` aur `cmp(b, a)` kabhi dono `true` nahi | `compare(a, b)` aur `compare(b, a)` ke sign ulte |
| Kram aage badhta hai | `cmp(a, b)` aur `cmp(b, c)` se `cmp(a, c)` | wahi, signs ke saath |
| Barabari aage badhti hai | a b ke barabar, b c ke barabar → a c ke barabar | wahi |

**Jaal 1: C++ me `<=`.** `[](int a, int b) { return a <= b; }` kehta hai ki 5, 5 se pehle aata hai. Ye niyam 1 todta hai, aur nateeja **undefined behaviour** hai. Asal me `sort` scan karte waqt comparator ko deewar ki tarah use karta hai: `<=` aur bahut saari barabar values ke saath scan array ke aakhir se aage nikal sakta hai. Program crash ho sakta hai, atak sakta hai, ya galat kram print kar sakta hai. `<` ya `>` lo, kabhi `<=` ya `>=` nahi.

**Jaal 2: Java me `a - b`.** a = 2 · 10^9 aur b = −2 · 10^9 par asli farq, 4 · 10^9, `int` me fit nahi hota. Wo ghoom kar negative ban jaata hai, to comparator kehta hai a < b. Phir sort galat kram ke saath chalta hai. C++ me yahi ghatana signed overflow hai: undefined behaviour. `Integer.compare(a, b)` (ya `Long.compare`) likho, jo kabhi overflow nahi karta.

**Jaal 3: bematlab comparator.** Random jawab, barabar keys par `-1`, ya NaN ho sakne wali `double` values par `<`, sab niyam todte hain. Java ka TimSort merge karte waqt inme se kuch pakad leta hai aur `IllegalArgumentException: Comparison method violates its general contract!` phenkta hai, aksar sirf badi inputs par. C++ jaanchta nahi; wahan phir undefined behaviour hai.

**Kisi bhi comparator ka jhatpat test:** har x ke liye `cmp(x, x)` false hona chahiye (Java: 0), aur 2 arguments badalne par jawab ulta hona chahiye, jab tak wo barabar na hon.
