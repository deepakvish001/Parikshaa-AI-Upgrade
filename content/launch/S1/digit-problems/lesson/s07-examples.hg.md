| Udaharan | Section | Input | Output | Kya sikhata hai |
|---|---|---|---|---|
| 1 | digit pattern | `40719` | `5 21 9` | ek loop me ginti, jod aur sabse bada |
| 2 | ulta karna | `9071` | `1709` | 64 bits me `rev = rev * 10 + n % 10` |
| 3 | number checks | `153` | `armstrong YES`, `perfect NO` | copy par do chakkar |
| 4 | base badalna | `250 16` | `FA` | sabse badi jagah pehle, 10 se 15 ke liye letters |
| 5 | dry run (neeche) | `1221` | `YES` | copy, ulta, milao |

Har ek ko haath se trace karo, phir edges try karo: Udaharan 1 `0` ke saath (`1 0 0` chhaapta hai), Udaharan 2 `1200` aur `1000000009` ke saath, Udaharan 3 `9474` (Armstrong) aur `28` (perfect) ke saath, Udaharan 4 `0 2` ke saath, aur Udaharan 5 `10` ke saath.
