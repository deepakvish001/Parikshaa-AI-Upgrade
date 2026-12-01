Bahut saare problems **best** plan maangte hain: 1 hall me sabse zyada talks, counter par sabse kam total waiting, budget me sabse zyada items, kisi amount ke liye sabse kam coins. Plan choices ki ek list hai, aur possible plans ki ginti bahut tezi se badhti hai. 20 talks ke 2^20, lagbhag 10^6, subsets hain. 20 customers 20! orders me khade ho sakte hain, jo 2 · 10^18 se bhi zyada hai. Sab try karna to sawaal hi nahi.

Ek **greedy** algorithm sab try nahi karta. Wo ek baar me 1 choice karta hai, wo choice leta hai jo abhi sabse acchi lagti hai, aur kabhi peeche nahi jaata. Jab ye kaam karta hai, to ye sabse simple tez solution hota hai: aksar ek sort aur 1 loop, kul O(n log n).

Pench "jab ye kaam karta hai" me hai. Bahut se greedy ideas sahi lagte hain aur galat hote hain. Isliye ye chapter algorithms ke saath 2 skills sikhata hai:

- Greedy ko **saabit karna**, **exchange argument** se: koi bhi best plan lo aur uski choices ko, 1 ke baad 1, greedy ki choices se badlo, bina use bura kiye.
- Greedy ko **todna**, **counter-example** se: ek chhota input jahan greedy ka jawab best nahi hai. Kisi bhi greedy par bharosa karne se pehle ek dhoondhna tumhari aadat banegi.

Ye kahan aata hai:

- **Interviews** me greedy pasand kiya jaata hai kyunki code chhota hota hai aur asli test reasoning ka hota hai. "End time se sort karna kyun kaam karta hai?" ek aam follow-up hai.
- 1000 se 1800 rating ke **contests** me aksar ek kahani ke peeche greedy core chhupa hota hai. Mushkil hissa sahi order dhoondhna hai jisse sort karein.
- **Aage ke stages** isi par bante hain. S5 greedy me heap jodta hai aur intervals ko gehraai se padhata hai. S7 dynamic programming (DP) laata hai un problems ke liye jahan greedy fail hota hai.

Is lesson ke baad ke 18 practice problems sab greedy hain, aur lagbhag har ek me ek lalchaane wala galat greedy hai. Unhe shuru karne se pehle counter-examples aur exchange argument wale sections padho.
