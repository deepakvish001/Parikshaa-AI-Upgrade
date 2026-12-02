`%` tum stage S1 se use kar rahe ho. S1 me tumne loop me guna kiya aur har step ke baad `% m` liya. S2 me tumne recursion se fast power likha, `powMod(b, e, m)`, jo har call par e ko aadha karta hai. Dono ko saath rakho. Ye chapter unhe S4 level tak le jaata hai: wo niyam jo har step ko safe banaate hain, iterative loop aur uska invariant jo use prove karta hai, inverse ke zariye division, aur 10^18 tak ke exponents aur moduli.

**Jawab "modulo 10^9+7" kyun aate hain.** Counting ke jawab bahut tezi se badhte hain. 20 lowercase letters ke 26^20 passwords hain, lagbhag 2 · 10^28. 30 logon ko line me lagaane ke 30! tareeke hain, lagbhag 2.65 · 10^32. Dono me se koi 64 bits me fit nahi hota, jinki limit lagbhag 9.2 · 10^18 hai. Problem setter ke paas 3 raaste hain. Big integers maango: dheema, aur languages ke beech na-insaafi. Approximate jawab maango: check karna mushkil. Ya ek fixed number M se divide karne ke baad ka **remainder** maango. 3rd hi standard hai. Remainder chhota aur exact hai, aur galat program kismat se use lagbhag kabhi match nahi karta.

To kaam "X nikalo" se badalkar "X mod M nikalo, **X ko kabhi pakde bina**" ho jaata hai. X me 30 digits ho sakte hain, aur tum unhe kabhi nahi dekhte. Tum har value 0 aur M − 1 ke beech rakhte ho, aur pakka karte ho ki har step wahi remainder de jo asli value deti. Agle section ke niyam theek yahi vaada karte hain.

Ye raha chapter ka naksha:

| tool | kya karta hai | cost |
|---|---|---|
| `+`, `-`, `*`, har ek ke baad `% MOD` | har value ko 0..M − 1 me rakhta hai | har step O(1) |
| `(x % MOD + MOD) % MOD` | negative remainder ko 0..M − 1 me badalta hai | O(1) |
| binary exponentiation | a^b mod m | O(log b) multiplications |
| `__int128` ya double-and-add | 10^18 tak ke m ke liye a · b mod m | O(1) ya O(log b) |
| matrix power | linear recurrence ka n-th term, n 10^18 tak | k × k matrix ke liye k^3 · log n |
| Fermat inverse a^(M − 2) | prime M ke liye a se division | O(log M) |
| factorials aur inverse factorials | bahut saari queries ke liye C(n, r) mod M | ek baar O(n), phir har query O(1) |

Yahan kya nahi hai: extended Euclid algorithm, Chinese remainder theorem aur Lucas' theorem baad ke stage me aate hain. Wo aisa modulus sambhaalte hain jo prime nahi hai, aur M se bada n.
