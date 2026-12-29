Class `Rack` likho, `Rack(int cap)` ke saath: zyada se zyada `cap` parcels ki queue, sabse purana pehle jaata hai, "nahi ho sakta" kehne ke dono tareeke ke saath.

| method | normal kaam | jab na ho sake |
|---|---|---|
| `boolean add(String p)` | `p` peechhe, `true` | bhara: `IllegalStateException` throw |
| `boolean offer(String p)` | `p` peechhe, `true` | bhara: `false` |
| `String remove()` | sabse purana hata kar do | khaali: `NoSuchElementException` throw |
| `String poll()` | sabse purana hata kar do | khaali: `null` |
| `String element()` | sabse purana do, rahne do | khaali: `NoSuchElementException` throw |
| `String peek()` | sabse purana do, rahne do | khaali: `null` |
| `int size()` | parcels ki ginti | |

Program do racks, `1` aur `2`, use karta hai aur har call ka jawab ya exception ka naam print karta hai.
