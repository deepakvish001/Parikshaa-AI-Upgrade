Channapatna ke ek khilaune wale ne lakdi ka ek box banaya hai jisme do dials hain. Har dial `1` se `n` tak ka ek poora number dikhata hai. Tum left dial ko `x` par aur right dial ko `y` par set karke button dabate ho. Tab box **dono** dials ko khud ghumata hai, aur tum do naye numbers padhte ho.

Naye numbers sirf `x` aur `y` par depend karte hain. Banane wala ek vaada karta hai: **button dabane se pehle ek ya dono dials ko upar ghumao, to koi naya number chhota nahi hota.** Wo same reh sakta hai.

Setting `(x, y)` ek **resting setting** hai agar button se kuch nahi badalta: naye numbers phir se `x` aur `y` hain.

**Zyada se zyada `900` baar button dabakar ek resting setting dhoondho.** Vaade ki wajah se kam se kam ek zaroor hoti hai. Kai hon to koi bhi sahi hai.

Function `findResting(n)` likho (Python aur C me: `find_resting`) jo `x` aur `y` lautaye. Iske andar `ask(x, y)` call karo, jo starter me diya hai:

- `1 ≤ x, y ≤ n`. Ye dials set karta hai, ek baar button dabata hai aur do naye numbers lautata hai. Har call tumhari di hui setting se shuru hoti hai, pichhli wali se nahi.
- `900` se zyada baar call karne par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me box ke andar ke rules hain. Tumhare function ko unhe nahi padhna hai.
