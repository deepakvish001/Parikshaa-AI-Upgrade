Imran Hyderabad ke ek bheed bhare bazaar me akele mobile repair desk chalata hai. Din bhar phones aate hain. Phone `j` (phones input ke kram me `1` se `n` tak numbered hain) minute `a[j]` par aata hai, use `d[j]` minute kaam chahiye, aur uski **urgency** `u[j]` hai: bada number zyada urgent hai (doctor ka phone game console se zyada urgent hai).

Imran hamesha us intezaar karte phone par kaam karta hai jo is kram me **pehle** aata hai:

1. **zyada urgency**;
2. barabar urgency par, **pehle aaya**;
3. aana bhi barabar ho to, **chhota phone number**.

Agar aisa phone aata hai jo table wale phone se pehle aata hai, to wo turant abhi ki repair **pause** karta hai, us phone ko bache minuton ke saath wapas intezaar ki line me rakhta hai, aur naya shuru karta hai. Pause hua phone baad me wahin se aage chalta hai jahan ruka tha. Agar koi phone theek usi minute aata hai jab repair khatam hoti hai, to wo repair pehle khatam maani jaati hai, to ye pause nahi hai. Jab koi phone intezaar me nahi hota, Imran agle phone ke aane tak khaali baitha rehta hai. Minute 0 par desk free hai.

Phone ka **waiting time** uska khatam hone ka minute minus aane ka minute minus uska kaam `d[j]` hai: wo saare minute jab wo dukaan me tha par table par nahi.

**Har din ke liye phone numbers us kram me print karo jisme Imran unhe khatam karta hai, aur doosri line par saare phones ka kul waiting time aur pauses ki ginti.**

Kul `t` din (test cases) hain. Function `runDesk(a, d, u)` likho (Python aur C me: `run_desk`) jo ek din ka finish order, kul waiting time aur pauses ki ginti lautaye. Time lagbhag `10^11` minute tak jaata hai, isliye din ko minute by minute chalana bahut dheema hai, aur har chunaav par poori intezaar ki line khojna bhi. Kul waiting time `2147483647` paar kar sakta hai: 64-bit integers lo.
