Set repeats hata deta hai, par kai problems ko ve chahiye: barabar prices, heights, sliding window ki values. C++ me `multiset` hai. Java me nahi hai, to hum `TreeMap<Integer, Integer>` lete hain jo har value ko uski copies ki ginti se jodta hai.

| Kaam | C++ `multiset<int> ms` | Java `TreeMap<Integer, Integer> cnt` |
|---|---|---|
| 1 copy jodo | `ms.insert(x)` | `cnt.merge(x, 1, Integer::sum)` |
| 1 copy hatao | `ms.erase(ms.find(x))` | `cnt.computeIfPresent(x, (k, c) -> c == 1 ? null : c - 1)` |
| har copy hatao | `ms.erase(x)` | `cnt.remove(x)` |
| x ki copies | `ms.count(x)`: O(log n + copies) | `cnt.getOrDefault(x, 0)` |
| kul size | `ms.size()` | apna counter rakho |

Bada jaal: value ke saath `ms.erase(x)` x ki **har** copy hataata hai. 1 copy hatane ke liye `find` ka iterator erase karo, aur pehle check karo ki wo `end()` nahi hai: `end()` erase karna undefined behaviour hai.

Java me function se `null` lautana key mita deta hai, to 0 copies wali koi value peeche nahi rehti. Agar zero reh jaate, to `ceilingKey` aisi value de sakta jo ja chuki hai. `cnt.size()` alag values ginta hai, to repeats ke saath size chahiye to total rakho.

**Hal kiya udaharan 3: values 5, 3, 5, 8, 5.** Multiset me 3 5 5 5 8 hai, aur `count(5)` 3 hai. 1 copy hatane par 3 5 5 8 bachta hai. Har 5 hatane par bachi 2 copies jaati hain, aur 3 8 rehte hain. Java har key ko uski ginti jitni baar likhkar wahi lines print karta hai.
