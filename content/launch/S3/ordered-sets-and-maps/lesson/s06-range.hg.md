Ordered container par loop keys ko sorted kram me dekhta hai: saari n keys ke liye O(n), har step amortised O(1). Ulte kram ke liye C++ me `rbegin()` se `rend()`, Java me `descendingSet()` ya `descendingMap()`.

**Range [a, b].** C++ me `lower_bound(a)` se shuru karo, a se ≥ pehli key, aur `upper_bound(b)` par ruko, b se > pehli key. Java me `subMap(a, true, b, true)` (ya `subSet`) ek **view** deta hai: copy nahi, usi tree par ek khidki. `headMap(a)` me a se < keys hain aur `tailMap(a)` me a se ≥.

Shuruaat dhoondhna O(log n) hai; k keys ki list O(k) aur jodti hai. Range ki keys ginna O(log n) **nahi** hai: `std::distance(lo, hi)` aur Java view ka `size()` dono k keys par chalte hain.

**Sabse chhota bahar nikalna:** C++ me `s.erase(s.begin())`, Java me `pollFirst()` ya `pollFirstEntry()`, jo khaali hone par `null` dete hain. `pollLast()` sabse bada nikalta hai.

**Range erase karna** 1 call hai: C++ me `m.erase(m.lower_bound(a), m.upper_bound(b))`, O(log n + k), ya Java me `m.subMap(a, true, b, true).clear()`.

**Hal kiya udaharan 4: due days ka calendar.** Days 5 se 12 quiz, essay aur project dete hain; day 8 se pehle lab aur quiz; day 15 se exam aur viva. 2 polls lab aur quiz nikalte hain. Days 8 se 14 saaf karne par exam aur viva bachte hain.

> **Note:** C++ me loop karte hue erase ke liye `it = s.erase(it);` likho, kabhi `s.erase(it); ++it;` nahi. Java me loop ke andar map ko sirf iterator ke `remove()` se badlo, warna `ConcurrentModificationException` milega.
