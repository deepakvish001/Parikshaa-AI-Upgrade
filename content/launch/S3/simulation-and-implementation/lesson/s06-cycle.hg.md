Kabhi k, yaani steps ki ginti, 10^18 tak hoti hai: 10^8 steps per second par 300 saal se zyaada. 2 aam shortcuts hain.

**Formula.** Agar har kadam state ko ek tay tareeke se badalta hai, to asar ko seedha jod do. Ek lift jo 3 floor upar, phir 1 neeche, baar-baar, floor 0 se, har jodi moves me 2 floor badhti hai: k moves ke baad wo 2 · (k / 2) + 3 · (k % 2) par hai.

**Cycle.** Agar state ki values seemit hain, to wo dohraayega. 7 lamps ke sirf 2^7 = 128 patterns hain, to 128 kadam ke andar koi pattern laut aata hai. Uske baad process hamesha dohraata hai, kyunki agla state sirf abhi ke state par tika hai.

Tareeka:

1. `firstSeen[state]` rakho, har state ka pehla kadam, aur `order[t]`, kadam t ka state.
2. Tab tak simulate karo jab tak abhi ka state `firstSeen` me pehle se na ho (ya kadam k tak, agar k chhota hai).
3. Agar dohraav kadam t par hai aur state pehli baar kadam `start` par dikha tha, to cycle length `len = t - start` hai.
4. k ≥ `start` ke liye kadam k ka state wahi hai jo kadam `start + (k - start) % len` ka.

`start` se pehle ke kadam **tail** hain; `k % len` use bhool jaata hai, yahi aam bug hai.

**Hal kiya udaharan 4: 10^18 second tak 7 lamps.** 7 lamps ek gol ghere me hain. Har second, ek lamp tab jalta hai jab uske 2 padosiyon me se theek 1 jal raha tha. Shuru me sirf lamp 0 jalta hai. State poori string hai, jo `map` (C++) ya `HashMap` (Java) ki key hai. Second 8 second 1 ko dohraata hai, to second 0 tail hai aur cycle length 7 hai. Second 10^18 second 1 + (10^18 − 1) % 7 = 1 se milta hai, sirf 8 kadam me mila.
