Ideas mel khaate hain. `=` jo karta hai, wo nahi.

| | C++ | Java |
|---|---|---|
| Saada data | `struct` (by default public), aggregate init `{a, b}` | `record` (Java 16+) ya `static class` |
| Fields bharna | initializer list `: x(x), y(y)` | constructor me `this.x = x;` |
| `b = a` | data copy karta hai | reference copy karta hai: 2 naam, 1 object |
| Bada object bhejna | `const T&`, warna copy hota hai | hamesha reference |
| Natural kram | `sort`, `set`, `map` ke liye `operator<` | `compareTo` ke saath `Comparable<T>` |
| Dusra kram | lambda | `Comparator` |
| Barabari | sirf `operator==` likhne ke baad | `==` matlab "ek hi object"; contents ke liye `equals` aur `hashCode` |

**C++:** `struct` by default public hai. Initializer list use karo, `sort` aur `set` ke liye `operator<` overload karo, aur saade data ke liye `{a, b}` aggregate init lo. `static` member ko struct ke bahar 1 definition bhi chahiye, `int Point::created = 0;`, ya C++17 me `inline static`.

**Java:** sab kuch class me rehta hai. Chhote data ke liye `record` (Java 16+), natural kram ke liye `compareTo` ke saath `Comparable<T>`. `equals`/`hashCode` ka contract S3 ke hashing chapter me aata hai. Contest file me nested classes `static class Point` likho; `static` ke bina `static main` ke andar `new Point(...)` compile nahi hota.

> **Note:** 10^6 C++ `Point` values 8 MB ka 1 block hain. 10^6 Java `Point` objects headers wale alag objects hain, aksar 3 guna memory. Bahut hot loops me Java coders kabhi-kabhi iski jagah 2 `int[]` arrays use karte hain.
