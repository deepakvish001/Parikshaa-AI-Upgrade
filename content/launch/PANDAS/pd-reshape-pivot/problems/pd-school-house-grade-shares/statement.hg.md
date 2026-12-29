**Har house ke andar** nikaalo ki uske kitne percent students ko har grade mila.

**`grade_shares(results, scale)` likho.** `results` ek DataFrame hai jisme har student ki ek row aur columns `house` aur `grade` hain. `scale` grade names ki list hai.

**Ek DataFrame return karo** jiske index me houses alphabetical order me hon, columns `scale` ke grades usi order me, aur cells 0 se 100 tak percent hon.

Scale ka jo grade kisi ko nahi mila, uska column phir bhi `0` ke saath rehta hai. Ek house ke percent jodkar 100 hote hain.
