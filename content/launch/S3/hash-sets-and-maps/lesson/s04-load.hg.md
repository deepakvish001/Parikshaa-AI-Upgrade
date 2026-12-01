**Load factor** size ÷ buckets hai: har bucket me keys ki average ginti. Jaise ye badhta hai, chains lambi hoti hain aur O(1) dheere-dheere bigadta hai.

Isliye hash table ka ek **maximum load factor** hota hai. Jab load iske paar jaata hai, table **rehash** karta hai: lagbhag 2 guna bada bucket array banata hai aur har key hilaata hai, kyunki bucket count ke saath `hash % buckets` badal jaata hai.

Sahi numbers library ki details hain, hashing ke niyam nahi:

| Library | Shuru ke buckets | Max load factor (default) | Badh kar |
|---|---|---|---|
| Java `HashMap` | 16 | 0.75 | 2 guna, 2 ki power |
| C++ `unordered_map` | library tay karti hai | 1.0 | lagbhag 2 guna; GCC prime chunta hai |

To naya Java `HashMap` 13th key aane par 16 se 32 buckets ho jaata hai, kyunki 13 > 0.75 · 16. C++ me `max_load_factor()` limit padhta ya set karta hai.

**Kya rehash dheema hai?** 1 rehash O(n) ka hai, par double hone ke baad agle ko utni nayi keys chahiye jitni table me hain. n inserts par moves n + n/2 + n/4 + ... < 2n tak judte hain. To n inserts O(n) ke hain: har insert **amortised O(1)**, jaise `vector` aur `ArrayList` me.

**Hal kiya udaharan 3: moves gino.** Program table ko tab badhata hai jab size buckets ke 3/4 se zyada ho, aur rehash se hili har key ginta hai. Doubling ke saath har key ke moves 2 se neeche rehte hain. 16 buckets ke fixed step ke saath ye n ke saath badhte hain: n = 100000 par har key ke lagbhag 4167, kul O(n²).

> **Note:** Final size pata ho to reserve karo: C++ me `m.reserve(n)`, Java me `new HashMap<>(2 * n)`. Tab raaste me koi rehash nahi hota.
