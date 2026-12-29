Tumhe kuch numbers milte hain. Har `n` ko uske **proper divisors** se teen groups me se ek me daalo: wo saare numbers jo `n` ko divide karte hain, `n` ko chhodkar. Unhe jodo. Phir:

- `n` **PERFECT** hai agar sum `n` ke barabar ho (6 = 1 + 2 + 3);
- `n` **ABUNDANT** hai agar sum `n` se bada ho (12: 1 + 2 + 3 + 4 + 6 = 16);
- `n` **DEFICIENT** hai agar sum `n` se chhota ho (8: 1 + 2 + 4 = 7).

**Har number ke liye uska group print karo.**

Do functions likho. `properDivisorSum(n)` √n tak ke pair loop se proper divisors ka sum lautata hai. `classify(n)` us sum ko `n` se compare karke shabd lautata hai. `n` 10^10 tak jaata hai, isliye `n` tak ka loop bahut slow hai.

Number 1 ka koi proper divisor hi nahi hai. Uska sum 0 hai, isliye 1 DEFICIENT hai.
