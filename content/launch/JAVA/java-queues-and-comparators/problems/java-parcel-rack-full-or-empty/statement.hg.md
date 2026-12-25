Post office do racks `1` aur `2` par parcels rakhta hai. Ek rack mein zyada se zyada `cap` parcels aate hain, aur sabse purana parcel pehle nikalta hai. Java queues "ye main nahi kar sakti" do tarah se kehti hain: **ek khaas value return karke** ya **exception throw karke**. Rack ko dono dene hain.

**Class `Rack` likho**, constructor `Rack(int cap)` aur in methods ke saath:

| method | normal kaam | jab na ho sake |
|---|---|---|
| `boolean add(String p)` | `p` ko peeche rakhta hai, `true` return karta hai | full: `IllegalStateException` throw karta hai |
| `boolean offer(String p)` | `p` ko peeche rakhta hai, `true` return karta hai | full: `false` return karta hai |
| `String remove()` | sabse purana hata kar return karta hai | khaali: `NoSuchElementException` throw karta hai |
| `String poll()` | sabse purana hata kar return karta hai | khaali: `null` return karta hai |
| `String element()` | sabse purana return karta hai, hataata nahi | khaali: `NoSuchElementException` throw karta hai |
| `String peek()` | sabse purana return karta hai, hataata nahi | khaali: `null` return karta hai |
| `int size()` | parcels ki ginti | |

Class ke aas paas ka program likha hua hai. Wo har call ka return, ya throw hui exception ka naam, print karta hai.
