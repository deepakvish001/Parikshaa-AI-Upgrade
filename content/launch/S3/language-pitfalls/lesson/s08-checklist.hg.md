Ise print karo, ya apne template me comment ki tarah rakho. Submit se pehle padho, aur achanak Wrong Answer ke baad phir.

| # | Jaanch | Surakshit aadat |
|---|---|---|
| 1 | Kya koi product, sum ya count 2 · 10^9 ke paar ja sakta hai? | `long long` / `long`; `1LL * a * b`, `(long) a * b` |
| 2 | `accumulate` se sum | start value `0LL` |
| 3 | `l` aur `r` ka beech | `l + (r - l) / 2` |
| 4 | Sabse chhoti value ka `abs` | chaude type me karo |
| 5 | `v.size() - 1`, `i < v.size() - 1` (C++) | `int n = (int) v.size();`, phir `i + 1 < n` |
| 6 | `size()` se milai signed value (C++) | size ko `int` me cast karo |
| 7 | Negative ho sakne wali value par `%` | `((a % m) + m) % m`, `Math.floorMod` |
| 8 | `Integer`, `Long`, `String`, arrays par `==` (Java) | `.equals`, `Arrays.equals` |
| 9 | `char*` par `==` (C++) | `strcmp` ya `std::string` |
| 10 | for-each ke andar remove (Java) | `it.remove()`, `removeIf` |
| 11 | Iterator loop ke andar `erase` (C++) | `it = v.erase(it);` |
| 12 | Iterator ya reference pakde hue `push_back` | index se loop |
| 13 | `double` par `==` | `fabs(a - b) < EPS`, ya integers |
| 14 | Sirf padhne ke liye `m[key]` (C++) | `m.count(key)`, `m.find(key)` |
| 15 | Real number chhapna | fixed decimals, jaisa statement kehta hai |

Row 14: C++ me missing key par `m[key]` use value 0 ke saath **insert** kar deta hai. Padhna likhna ban jaata hai, aur map par baad ka loop wo keys dekhta hai jo input me thi hi nahi. Hamari machine par `cnt["mango"] == 0` ki 1 jaanch ne map ko size 1 se size 2 kar diya. Java ka `map.get(key)` kuch insert nahi karta aur `null` lautata hai; use `int` me unbox karna throw karta hai. `getOrDefault(key, 0)` use karo.
