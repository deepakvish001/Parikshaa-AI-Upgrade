DSA ka zyadatar hash map code 4 me se 1 pattern hota hai:

| Pattern | Sawaal | C++ | Java |
|---|---|---|---|
| Ginti | kitni baar? | `freq[x]++` | `freq.merge(x, 1, Integer::sum)` |
| Pehle dekha | kya x aaya hai? | `!seen.insert(x).second` | `!seen.add(x)` |
| Key se index | jodidaar kahan tha? | `pos.find(t - x)` | `pos.get(t - x)` |
| Key se list | kaun si positions ek key share karti hain? | `groups[k].push_back(i)` | `groups.computeIfAbsent(k, z -> new ArrayList<>()).add(i)` |

**Hal kiya udaharan 4: 1 chhote input par 4 patterns.**

1. **Ginti.** 6 votes. `freq[w]++` naye word ke liye chalta hai, kyunki `[]` pehle use 0 ke saath banata hai; `merge` 1 rakhta hai ya 1 jodta hai. Print se pehle keys sort hoti hain: apple=1 kiwi=2 mango=3.
2. **Pehle dekha.** 4, 9, 2, 7, 9, 4 ek-ek karke insert karo. Pehla fail hua insert pehla repeat hai: index 4 par 9. 4 pehle aata hai, par uski 2nd copy baad me aati hai.
3. **Key se index (two sum).** Har x ke liye, ab tak dekhi values me 11 − x dhoondho. Index 2 par value 2 hai, aur 9 index 1 par hai. Pehle dhoondho, phir x rakho, taaki x khud se jodi na banaye.
4. **Key se list.** Har value apni positions se judti hai: 4 → [0, 5], 9 → [1, 4].

Har ek 1 pass hai, har element par average O(1) kaam: O(n), jabki har jodi O(n²) hai.

> **Note:** Chhoti integer keys ke liye, maan lo 0 ≤ x ≤ 10^6, counts ka saada array kisi bhi hash map se tez hai. Badi, negative, string ya bikhri keys ke liye hash map lo.
