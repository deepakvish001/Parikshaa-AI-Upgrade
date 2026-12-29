Tumhe parcel weights ki `k` lists di hain, har ek **halke se bhaari sorted**; list khaali bhi ho sakti hai. Unhe **rounds me** merge karo:

- Har round me lists ko unke abhi ke order me jodo (1 ke saath 2, 3 ke saath 4, …). Har jodi usi jagah ek sorted list me **merge** hoti hai.
- Lists odd hon to aakhri wali **rukti hai**: wo bina badle agle round ke aakhir me jaati hai, aur uski koi cost nahi.
- Ek list bachne par ruk jao. `k = 1` ho to koi round nahi.

`p` aur `q` parcels wali lists merge karne me **`p + q` moves** lagte hain. **Aakhri sorted list print karo, phir saare rounds ke kul moves.**

Jaise `[3, 9]`, `[1, 4, 4]`, `[7]`, `[2, 8, 10]`, `[5, 6]` me: round 1 ki cost 5 aur 4, aur `[5, 6]` rukti hai. Round 2 pehli do ko merge karta hai (9), `[5, 6]` phir rukti hai. Round 3 ki cost 11. Total `5 + 4 + 9 + 11 = 29`.

`mergeTwo(a, b)` likho (Python aur C me: `merge_two`) jo do sorted lists merge kare, aur `mergeRounds(lists)` (Python aur C me: `merge_rounds`) jo rounds chala kar aakhri list aur moves de.
