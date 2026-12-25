Mele ki ek mithai dukaan bills ko ek **binary abacus** par jodti hai. Do numbers jodne ke liye wo sabse neeche ke bit se upar chalti hai, bilkul column addition jaise: har column me dono bits aur pichhle column ka carry judta hai. **Jab bhi koi column carry banata hai, ghanti ek baar bajti hai.** Jaise 7 aur 1 jodne par wo 3 baar bajti hai.

Dukaan ke paas `n` bills hain, values `a[1], ..., a[n]`. Raat bhar me maalik **bills ka har pair** `i < j` ek baar jodta hai, har baar khaali abacus se.

**Batao ghanti kul kitni baar bajti hai.** Barabar value wale bills bhi alag bills hain.

Function `bellRings(n, a)` likho (Python aur C me: `bell_rings`) jo ye total lautaye. Ye 32 bits se bada ho sakta hai.
