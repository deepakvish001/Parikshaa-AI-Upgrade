`sort` baar-baar poochhta hai "kya a, b se pehle aata hai?". Tumhare `Edge` ke liye jawab tumhe dena hai.

**C++: `operator<`.** True lautao jab ye edge pehle aaye. Pehli key ki tulna karo; sirf barabari par agli ki:

```cpp
bool operator<(const Edge& o) const {
    if (w != o.w) return w < o.w;      // first by weight
    if (u != o.u) return u < o.u;      // then by u
    return v < o.v;                    // then by v
}
```

Ab `sort`, `set<Edge>`, `map<Edge, int>` aur `priority_queue<Edge>` (sabse bada upar) chalte hain. Dusre kram ke liye lambda do: `sort(v.begin(), v.end(), [](const Edge& a, const Edge& b) { return a.w > b.w; });`. Niyam **strict** hona chahiye: 2 barabar edges ke liye `a < b` aur `b < a` dono false. Kabhi `<=` mat likho; tab `sort` crash ya loop kar sakta hai.

**Java: `Comparable` aur `Comparator`.** `implements Comparable<Edge>` aur `public int compareTo(Edge o)`, jo negative number, 0 ya positive number lautaye, ise `Collections.sort`, `Arrays.sort`, `TreeSet`, `TreeMap` aur `PriorityQueue` (sabse chhota upar) use karte hain. Dusre kram ke liye `Comparator` do, jaise `Comparator.comparingInt(Edge::w)`. `Integer.compare(w, o.w)` likho, kabhi `w - o.w` nahi, jo lagbhag 2 · 10^9 par overflow karta hai.

**Barabar hona alag sawaal hai.** Sorted set 2 objects ko ek maanta hai jab tulna 0 kahe. Java me `a == b` poochhta hai "ek hi object?"; `equals` contents tabhi dekhta hai jab override ho, aur `HashSet` ko `equals` aur `hashCode` saath me override kiye hue chahiye (record dono karta hai; poora contract S3 ke hashing chapter me). C++ me struct par `==` tab tak compile nahi hota jab tak `operator==` na likho.
