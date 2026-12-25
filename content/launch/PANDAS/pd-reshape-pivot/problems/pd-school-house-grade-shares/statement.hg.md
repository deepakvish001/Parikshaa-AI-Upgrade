Ek school houses mein banta hai. Test ke baad har student ka ek house aur ek grade hai. Principal ko dekhna hai ki **har house ke andar** kitne percent students ko har grade mila.

**`grade_shares(results, scale)` likho.** `results` ek DataFrame hai jisme har student ki ek row aur columns `house` aur `grade` hain. `scale` grade names ki list hai. Ek DataFrame return karo jiske index mein houses alphabetical order mein hon, columns `scale` ke grades usi order mein, aur cells 0 se 100 tak percent hon.

Scale ka jo grade kisi ko nahi mila, uska column phir bhi `0` ke saath rehta hai. Ek house ke percent jodkar 100 hote hain.
