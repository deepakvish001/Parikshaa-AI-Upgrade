`sort` ko baar-baar poochhna padta hai, "kya a, b se pehle aata hai?". `int` ke liye use jawab pata hai. Tumhare `Edge` ke liye nahi, to tumhe batana padega.

**C++: `operator<`.** Ek member `bool operator<(const Edge& o) const` likho jo true lautaye jab ye edge `o` se pehle aata ho. Pehli key ki tulna karo; sirf barabari par agli key dekho:

```cpp
bool operator<(const Edge& o) const {
    if (w != o.w) return w < o.w;      // first by weight
    if (u != o.u) return u < o.u;      // then by u
    return v < o.v;                    // then by v
}
```

Ab `sort(edges.begin(), edges.end())` chalta hai, aur `set<Edge>`, `map<Edge, int>` aur `priority_queue<Edge>` bhi (jo **sabse bade** ko upar rakhta hai). Struct ko chhuye bina dusre kram ke liye **compare function** do, aksar lambda: `sort(v.begin(), v.end(), [](const Edge& a, const Edge& b) { return a.w > b.w; });`.

Niyam **strict** hona chahiye: 2 barabar edges ke liye `a < b` aur `b < a` dono false hone chahiye. Kabhi `<=` mat likho. `<=` ke saath `sort` array ke aakhir se aage padh sakta hai ya kabhi khatam nahi hota.

**Java: `Comparable` aur `Comparator`.** Class `implements Comparable<Edge>` kehti hai aur `public int compareTo(Edge o)` likhti hai, jo negative number, 0 ya positive number lautata hai. `Collections.sort`, `Arrays.sort`, `TreeSet`, `TreeMap` aur `PriorityQueue` (sabse chhota upar) sab ise use karte hain. Dusre kram ke liye `Comparator` do: lambda `(a, b) -> ...` ya `Comparator.comparingInt(Edge::w)`.

`compareTo` ke andar `Integer.compare(w, o.w)` use karo, kabhi `return w - o.w;` nahi. Lagbhag 2 · 10^9 ki values par ghatana overflow karta hai aur sign ulta aata hai.

**Barabar hona alag sawaal hai.** Sorted set 2 objects ko ek maanta hai jab tulna 0 kahe. Hash set kuch aur poochhta hai:

- Java me objects par `a == b` poochhta hai "kya ye **ek hi object** hain?", "kya contents same hain?" nahi. `a.equals(b)` contents ki tulna tabhi karta hai jab class `equals` override kare. `HashSet` aur `HashMap` ko `equals` **aur** `hashCode` chahiye, dono saath me override kiye hue. Record dono khud kar deta hai; poora contract S3 ke hashing chapter me aayega.
- C++ me struct par `a == b` tab tak compile nahi hota jab tak tum `operator==` na likho (ya C++20 me `= default` na maango).
