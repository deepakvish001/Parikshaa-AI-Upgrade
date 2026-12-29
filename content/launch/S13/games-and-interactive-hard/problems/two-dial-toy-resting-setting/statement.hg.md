**Do dials ki aisi setting dhoondho jo button dabane se na badle, zyada se zyada `900` presses me.** Har dial `1` se `n` tak ka poora number dikhata hai. Tum left dial ko `x` aur right ko `y` par set karke button dabate ho. Box **dono** dials ghumata hai, aur tum do naye numbers padhte ho.

Naye numbers sirf `x` aur `y` par depend karte hain. Ek vaada hai: **dabane se pehle ek ya dono dials upar karo, to koi naya number chhota nahi hota.** Wo same reh sakta hai.

`(x, y)` **resting setting** hai agar naye numbers phir se `x` aur `y` hi hon. Vaade se kam se kam ek zaroor hoti hai. Koi bhi ek sahi hai.

`findResting(n)` likho (Python aur C me: `find_resting`) jo `x` aur `y` lautaye. Starter ka `ask(x, y)` call karo:

- `1 ≤ x, y ≤ n`. Ye dials set karke ek baar dabata hai aur do naye numbers lautata hai. Har call tumhari di setting se shuru hoti hai, pichhli se nahi.
- `900` se zyada calls par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me box ke rules hain. Tumhare function ko unhe nahi padhna hai.
