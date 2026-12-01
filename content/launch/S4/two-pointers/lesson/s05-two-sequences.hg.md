Teesre roop me har pointer apni list me rehta hai. `i` list `A` par chalta hai, `j` list `B` par, aur dono sirf aage badhte hain.

**2 sorted lists merge karo.** Dadar station par Western aur Central lines dono departure times ki sorted list deti hain, aur board unhe mila kar dikhata hai. 2 fronts dekho, `A[i]` aur `B[j]`. Chhota wala board par likho aur us pointer ko aage badhao. Jab ek list khatam ho, doosri ka baaki copy kar do. Cost O(n + m) hai.

**Common elements.** Library aur computer lab dono roll numbers ki sorted list rakhte hain. Dono par kaun hai? Fronts compare karo:

- `A[i] < B[j]`: `A[i]` aage `B` me nahi aa sakta, kyunki `B` sirf badhta hai. `i` badhao.
- `A[i] > B[j]`: wahi baat, to `j` badhao.
- Barabar: use ek baar print karo, phir dono lists me uski saari copies chhod do.

**Kya ek shabd text me kram se chhupa hai?** `chai` jaanchne ke liye `j` ko text par chalao. `i` ko `chai` par sirf tab badhao jab letters milein. Agar `i` ant tak pahunche, to jawab haan hai.

**Hal kiya udaharan 3** timetables ko `5 9 18 18 25 30 47 52 60 70 81` me merge karta hai. Ye dono lists wale students bhi dhoondhta hai: `4 8 15`.
