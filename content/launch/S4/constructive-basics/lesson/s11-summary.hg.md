- Ek **constructive** problem tumse koi bhi 1 valid cheez banane ko kehta hai, ya -1 print karne ko. Sabse simple jawab banao; search mat karo.
- **Pehle chhote n.** n = 1 se 5 haath se ya brute force se hal karo, jawab ek table me likho, aur dekho kya muft hai (product me 1s, xor me dohraayi value).
- **-1 ko proof chahiye.** Ek invariant dhoondho: parity (pairs ko even n chahiye), sum ki seemayein (n distinct positive values ka sum kam se kam n(n + 1)/2), counts (n numbers me n − 1 bagal wale pairs). Sum s aur xor x ke liye: x ≤ s aur s − x even, phir x, d, d.
- **Tukde:** alternating, reverse, 1..n shift, zig-zag (positions 2-3, 4-5, ... swap), i ko n + 1 − i ke saath pair, reversed tail ke saath sorted prefix, 1 end se greedy. Odd n ya aakhri jagahein haath se theek karo.
- **Checker** har token check karta hai: ginti, range, dohraav, phir property. Wo ek wajah return karta hai. Use galat jawabon par bhi test karo.
- **Stress loop** kuch sau tak ke har n ke liye builder aur checker bulata hai. C++: `#ifdef LOCAL` ke andar, `-DLOCAL` ke saath compile. Java: `assert selfTest();`, `java -ea Main` ke saath chalao. Self-test ka message `cerr` ya `System.err` par print karo.
- **Sample 1 jawab hai, ekmatra jawab nahi.** Judge ek checker chalata hai. Theek match tabhi karo jab statement 1 jawab tay kare, jaise dictionary order me sabse chhota.
- **Format phir bhi maayne rakhta hai:** theek n tokens, -1 jaisa likha hai, range me values, 64-bit sums, tez output.

**Revision card.** Front: "koi bhi valid jawab print karo, ya -1" kaise hal karte ho? Back: chhote n haath se; -1 ke liye ek invariant, brute force se check kiya; tukdon se banao; har token ke liye checker; `#ifdef LOCAL` ya `java -ea` ke neeche saare chhote n stress karo; koi bhi valid jawab maana jaata hai jab tak statement 1 tay na kare.
