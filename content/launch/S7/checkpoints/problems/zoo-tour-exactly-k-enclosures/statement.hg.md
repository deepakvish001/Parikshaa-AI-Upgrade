Ek zoo me `n` enclosures paths se jude hain, aur kisi bhi do ke beech theek ek raasta hai. Gate enclosure `1` par hai. Enclosure `i` dekhne par `joy[i]` points milte hain. Har enclosure `i > 1` se ek path enclosure `parent[i]` tak jaata hai, jo gate ki taraf agla hai, aur wo path `len[i]` metre lamba hai.

Tour gate se shuru hota hai, **theek `k` alag enclosures** dekhta hai (gate bhi ek gina jaata hai) aur gate par wapas aata hai. Kisi enclosure tak jaane ke liye raaste ke har enclosure se guzarna, yaani use dekhna, padta hai. Har use hua path **do baar** chala jaata hai, jaana aur aana, aur har metre `1` point ka kharcha hai.

**Sabse bada score batao: dekhe gaye enclosures ka total joy minus chale gaye metre.** Ye negative bhi ho sakta hai.

Function `bestTour(k, parent, length, joy)` likho (Python aur C me: `best_tour`) jo ye score lautaye.
