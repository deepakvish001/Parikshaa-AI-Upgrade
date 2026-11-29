Dono bhashaon me ideas same hain. `=` kya karta hai, wo same nahi.

| | C++ | Java |
|---|---|---|
| Saada data type | `struct` (members by default public) | `record` (Java 16+) ya `static class` |
| Chhupa data | `class` (members by default private) | kisi bhi class me `private` fields |
| Fields bharna | initializer list `: x(x), y(y)`, ya aggregate init `{a, b}` | constructor me `this.x = x;`, har baar `new` |
| Objects par `b = a` | saara data copy karta hai | reference copy karta hai: 2 naam, 1 object |
| Bada object bhejna | `const T&`, warna poora object copy hota hai | hamesha reference, kabhi copy nahi |
| Natural kram | `operator<`, jise `sort`, `set`, `map` use karte hain | `compareTo` ke saath `Comparable<T>` |
| Dusra kram | compare function ya lambda | `Comparator` |
| Barabari | jab tak `operator==` na likho, kuch nahi | `==` matlab "ek hi object"; contents ke liye `equals` aur `hashCode` |

**C++:** `struct` by default public hai. Members ko initializer list me bharo, apne type ko `sort` aur `set` me use karne ke liye `operator<` overload karo, aur saada data `{a, b}` aggregate init se banao. Kuch numbers se bada jo bhi ho, use `const T&` ki tarah bhejo. `static` data member ko struct ke bahar 1 definition bhi chahiye, `int Point::created = 0;`, ya C++17 me `inline static int created = 0;`.

**Java:** har code kisi class me rehta hai. Chhote, kabhi na badalne wale data ke liye `record` (Java 16+), natural kram ke liye `compareTo` ke saath `Comparable<T>`, aur kisi bhi dusre kram ke liye `Comparator` use karo. `equals`/`hashCode` ka contract S3 ke hashing chapter me sikhaya jaata hai; tab tak yaad rakho ki dono saath me override karne hote hain, aur record ye pehle se karta hai.

> **Note:** Memory bhi alag hai. 10^6 points ka C++ `vector<Point>` 8 MB ka 1 block hai. 10^6 points ka Java `Point[]` 10^6 references ka array hai aur saath me 10^6 alag objects, har ek header ke saath, aksar 3 guna memory, heap me bikhri hui. Laakhon points par chalne wale hot loops ke liye Java coders kabhi-kabhi iski jagah 2 `int[]` arrays use karte hain.
