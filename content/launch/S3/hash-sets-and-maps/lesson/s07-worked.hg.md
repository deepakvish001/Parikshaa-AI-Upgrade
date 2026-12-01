Hal kiye udaharan 1 se 4 hashing, collisions, load factor aur patterns wale sections me hain. 5th ek **API drill** hai: calls ki ek tay list. Har line kya print karegi, bolo, phir milao.

**Hal kiya udaharan 5: insert, find, count aur erase.**

| Call | C++ | Java | Print |
|---|---|---|---|
| insert 5, insert 8 | `s.insert(x).second` | `s.add(x)` | added, added |
| insert 5 phir se | false | false | already there |
| count 5, count 7 | `s.count(x)` | `s.contains(x)` | 1, 0 |
| erase 8, erase 8 | `s.erase(8)`: 1, phir 0 | `s.remove(8)`: true, phir false | 1 removed, 0 removed |
| size | `s.size()` | `s.size()` | 1 |

Stock map me "pen" ko 2nd assignment use overwrite karta hai, to pen 7 par khatam hota hai. `stock["ink"] += 2` "ink" ko 0 ke saath banata hai aur 2 jodta hai; Java ka `merge` yahi karta hai. "cap" ko `find` ya `get` se dhoondhna absent batata hai aur use **nahi** jodta, to size 2 rehta hai. Gayab key ko erase karna error nahi hai: wo 0 batata hai.
