Ek mithai company ke `k` godown hain. Har godown head office ko apne parcels ke vazan ki list grams me bhejta hai, **halke se bhaari ki taraf sorted**. Jis godown me koi parcel nahi, wo khaali list bhejta hai. Head office ko saare parcels ki ek list chahiye, halke se bhaari ki taraf sorted.

Clerk Bhavna lists ko **rounds me** merge karti hai:

- Har round me lists apne maujooda kram me li jaati hain aur jodiyon me baanti jaati hain: list 1 ke saath list 2, list 3 ke saath list 4, aur aise hi aage. Har jodi ek sorted list me **merge** hoti hai, kram me usi jagah par.
- Agar lists ki ginti odd hai, to aakhri list ka koi saathi nahi. Wo **intezaar** karti hai: bina badle agle round ki lists ke aakhir me jaati hai, aur iska koi kharcha nahi.
- Rounds tab tak chalte hain jab tak ek hi list na bache. Agar `k = 1`, to koi round hota hi nahi.

`p` aur `q` parcels wali do lists merge karne me har parcel nayi list me ek baar likha jaata hai, to kharcha **`p + q` moves** hai.

**Aakhri sorted list print karo, aur phir saare rounds ke kul moves.**

Jaise, lists `[3, 9]`, `[1, 4, 4]`, `[7]`, `[2, 8, 10]`, `[5, 6]` ke saath: round 1 pehli do ko merge karta hai (5 moves) aur agli do ko (4 moves), aur `[5, 6]` intezaar karti hai. Round 2 me teen lists hain: wo pehli do merge karta hai (9 moves), aur `[5, 6]` phir intezaar karti hai. Round 3 aakhri do lists merge karta hai (11 moves). Kul `5 + 4 + 9 + 11 = 29` hai.

`mergeTwo(a, b)` likho (Python aur C me: `merge_two`), jo do sorted lists merge karta hai, aur `mergeRounds(lists)` (Python aur C me: `merge_rounds`), jo rounds chalata hai aur aakhri list aur moves deta hai.
