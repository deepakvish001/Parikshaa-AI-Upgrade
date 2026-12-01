Shivaji Park ground par Saturday ki practice hai. Coach ke paas team ka batting order hai, par sirf ek chain ki tarah: har player jaanta hai ki uske **theek baad** kaun bat karta hai. Players `1` se `n` tak numbered hain, aur har ek ka ek registration number hai. Player numbers sirf label hain: order kisi bhi tarah store ho sakta hai.

`h` opening batter hai. Har player `i` ke liye, `next[i]` wo player hai jo `i` ke theek baad bat karta hai, ya `0` agar `i` aakhri me bat karta hai.

Practice ke do nets hain. Coach batting order ka **pehla hissa** net 1 par bhejte hain aur **doosra hissa** net 2 par, har hissa apne batting order me. Jab team me odd ginti ke players hon, to pehle hisse ko extra player milta hai, to net 1 ko `(n + 1) / 2` players milte hain.

**Har team ke liye do lines print karo: pehle hisse ke registration numbers, phir doosre hisse ke (ya `empty` agar doosre hisse me koi player nahi).**

Ek function `splitHalves(nxt, head)` likho jo ek `next` link badal kar batting order ko do hisson me **kaate**, aur doosre hisse ka pehla player lautaye (`0` agar wo khaali hai). Order par **ek baar** chalo, pehle gine bina, aur `O(1)` extra memory use karo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** `n = 6` ke liye hisse 3 aur 3 hain; `n = 7` ke liye 4 aur 3; `n = 1` ke liye 1 aur 0.
