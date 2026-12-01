Ahmedabad me ek Diwali rangoli contest me har team ko rangeen powder ke dots ki ek lambi strip milti hai. Rang hain laal `R`, hara `G`, peela `Y` aur neela `B`. Strip string `s` hai.

Team strip ko saaf kar sakti hai, ek baar me dots ka ek pair. Pair do aise dots hain jo **abhi ek doosre ke bagal** me hain:

- laal dot ke baad hara dot, `RG`, `x` points deta hai;
- hara dot ke baad laal dot, `GR`, `y` points deta hai.

Pair saaf ho jaata hai, aur strip **sikud kar judti** hai: gap ke dono taraf ke dots padosi ban jaate hain. Peele aur neele dots kabhi saaf nahi hote, aur koi pair unke upar se kood nahi sakta. Team kabhi bhi ruk sakti hai.

**Sabse bada kul points print karo jo team kama sakti hai.**

Agar koi pair hat hi nahi sakta, to `0` print karo. Functions `removePairs(s, a, b)` aur `bestPoints(s, x, y)` likho (Python aur C me: `remove_pairs`, `best_points`). Strip me `5 · 10^5` dots ho sakte hain, isliye har removal ke baad strip dobara dhoondhna bahut slow hai, aur total `2^31` paar kar sakta hai: 64-bit integers lo.
