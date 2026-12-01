Template dono languages me same text hai. Farak types aur library me hain.

| topic | C++ | Java |
|---|---|---|
| array size | `(int)a.size() - 1`: `size()` unsigned hai, to − 1 se pehle cast karo | `a.length - 1` |
| khaali array | cast se `hi = -1`, loop kabhi nahi chalta, -1 lautta hai | `hi = -1`, wahi |
| `lo + hi` me overflow | undefined behaviour | ghoom kar negative number |
| surakshit beech | `lo + (hi - lo) / 2` | wahi, ya `(lo + hi) >>> 1` |
| pehli value ≥ x | `lower_bound(...) - a.begin()` | `lowerBound` khud likho |
| pehli value > x | `upper_bound(...) - a.begin()` | `upperBound` khud likho |
| kya x hai? | `binary_search(...)` `bool` lautata hai | `Arrays.binarySearch(a, x) >= 0` |
| gayab x | bounds seedha insertion point dete hain | −(insertion point) − 1, `-r - 1` se decode |
| lists | `vector` par wahi calls | `Collections.binarySearch(list, x)`, wahi contract |
| badi values | `long long` | `long`; `Arrays.binarySearch` ka `long[]` version hai |

**C++ ka unsigned jaal.** Khaali vector par `a.size() - 1` −1 nahi hai. `size()` unsigned number lautata hai, to 0 − 1 ghoom kar lagbhag 1.8 · 10^19 ban jaata hai. `int` me rakhne par ye implementation-defined hai, aur `size_t` ki tarah use karne par loop array ke bahut bahar padhta hai. `(int)a.size() - 1` likho, cast pehle.

**Array ke ek hisse me search.** C++ iterators deta hai, to `lower_bound(a.begin() + l, a.begin() + r, x)` indices l se r − 1 tak search karta hai, aur index ab bhi `it - a.begin()` hai. Java me usi half-open hisse ke liye `Arrays.binarySearch(a, from, to, x)` hai. Jo insertion point wo pack karta hai wo poore array ka index hai, `from` se doori nahi.

**Comparators.** Dono libraries maanti hain ki jis order se tum search karte ho, array usi order se sorted hai. Agar tumne C++ me `greater<int>()` se sort kiya, to `lower_bound` ko bhi `greater<int>()` do. Java me `Collections.binarySearch(list, x, Collections.reverseOrder())` descending list ke liye yahi karta hai. Apne template ke saath comparisons haath se palto, jaise hands-on task me.
