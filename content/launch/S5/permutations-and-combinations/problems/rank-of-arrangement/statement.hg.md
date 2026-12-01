Kavita Itarsi Junction ke reservation office me kaam karti hai. Har special coach ko **alag-alag** letters ka ek code milta hai, aur office har letters ke set ke liye ek register rakhta hai: un letters ki saari arrangements, har ek ek baar **dictionary order** me likhi hui aur 1 se numbered. Letters `a b c` ke liye register me hai `1: abc`, `2: acb`, `3: bac`, `4: bca`, `5: cab`, `6: cba`.

Registers print karne ke liye bahut lambe hain. 20 letters ke saath `20! = 2432902008176640000` lines hain. Jab koi coach aata hai, Kavita ke paas sirf uska code hota hai aur use uska line number chahiye.

**Har code ke liye uski position print karo, uske letters ki saari arrangements ki dictionary-order list me, 1 se ginti karke.**

- Sorted word hamesha position 1 par hai, aur ghatte kram ke letters position `n!` par.
- Ye `k`-vi arrangement dhoondhne ka bilkul ulta hai: wahan hamare paas `k` tha aur word chahiye tha; yahan word hai aur `k` chahiye.

Ek recursive function `rankOf(word, from, fact)` likho (Python me: `rank_of(word, fact)`, bache hue slice par kaam karte hue; C me: `rank_of(w, m)`) jahan `fact[m] = m!`:

- base case word ka khaali bacha hissa hai: 1 lautao;
- warna pehle letter ke baad ke wo letters gino jo usse **chhote** hain. Unme se har ek pehli seat me ho sakta tha, aur har ek `(m − 1)!` words ka block shuru karta hai jo is word se pehle aate hain. Word ke baaki hisse ka rank jodo.

Jawab `20!` jitna bada ho sakta hai, to use 64-bit integer chahiye.
