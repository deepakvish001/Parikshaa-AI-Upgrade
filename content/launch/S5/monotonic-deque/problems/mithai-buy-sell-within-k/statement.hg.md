Sharma ji Mathura me mandir wali sadak ke paas ek mithai ki dukaan chalate hain. Har subah dairy cooperative us din ke khoye ka daam tay karti hai. Sharma ji ko agle `n` dinon ke daam pehle se pata hain: `p[1], ..., p[n]` rupaye prati kilo.

Wo **ek trade** karte hain: kisi din `i` par khoye ka ek batch khareedte hain aur poora batch kisi baad ke din `j` par ek bade mithai banane wale ko bech dete hain. Khoya jaldi kharab hota hai, isliye khareedne ke `k` dinon ke andar bechna zaroori hai:

- `1 ≤ j − i ≤ k` (ek hi din khareedna aur bechna allowed nahi hai);
- profit `p[j] − p[i]` rupaye prati kilo hai. Ye negative bhi ho sakta hai: ghaata.

Cooperative ke contract ke hisaab se unhe ye trade theek ek baar karna hi hai. **Sabse bada profit print karo jo wo kama sakte hain.** Agar har allowed trade me ghaata hai, to sabse chhota ghaata negative number ki tarah print karo.

Input me `t` test cases hain, har market season ka ek; har ek ka jawab alag se do. Function `bestTrade(p, k)` likho (Python aur C me: `best_trade`) jo ek case ka jawab lautaye. Har bechne wale din ke liye saare `k` khareedne wale din check karna bahut dheema hai jab `n` aur `k` dono `10^5` ke paas hon.
