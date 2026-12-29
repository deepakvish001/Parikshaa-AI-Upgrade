Gate se shuru hokar wapas aane wala theek `k` enclosures ka tour chuno jiska score sabse bada ho.

- `n` enclosures ek tree banate hain, gate enclosure `1` par hai.
- Enclosure `i` `joy[i]` points deta hai. Har `i > 1` se `len[i]` metre ka path `parent[i]` tak hai, gate ki taraf.
- Tour gate se shuru hokar **theek `k` alag enclosures** dekhta hai (gate bhi gina jaata hai) aur gate par lautta hai.
- Raaste ke saare enclosures bhi dekhe jaate hain.
- Har use hua path **do baar** chala jaata hai, aur har metre `1` point ka kharcha hai.

**Sabse bada score (total joy minus chale metre) lautao.** Negative bhi ho sakta hai.

Function `bestTour(k, parent, length, joy)` likho (Python aur C me: `best_tour`) jo ye score lautaye.
