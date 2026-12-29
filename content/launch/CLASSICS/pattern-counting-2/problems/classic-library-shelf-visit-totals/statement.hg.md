**Har us jagah ke total visits nikaalo jo kisi line me aayi hai, ya aisi jagah ko apne andar rakhti hai.** Jagahon ko naam ke plain character (ASCII) order me sort karke lautao.

Jagahon ke dotted naam hain. `science` ek section hai, `science.physics` uske andar ek rack hai, aur `science.physics.optics` us rack ke andar ek shelf hai. Har log line me visits ki ginti aur ek jagah ka naam hai. Kisi jagah ka visit **har us jagah ke liye bhi gina jaata hai jiske andar wo hai**: `4 science.physics` se `science.physics` me 4 judte hain aur `science` me bhi 4. Ek hi naam kai lines me aa sakta hai.

Function `visitTotals(n, visits, names)` likho (Python aur C me: `visit_totals`).
