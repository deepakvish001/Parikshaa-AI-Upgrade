**Saari `n` boats ka sabse kam mumkin total nuksaan batao.**

- Main crane **ek baar me ek boat** utaarti hai, jis order me tum chaho, minute `0` se shuru, bina ruke.
- Boat `i` ko us par `t[i]` minute lagte hain. Jab tak uski utraai khatam nahi hoti, boat `i` har minute `w[i]` rupaye khoti hai.
- Side pier par ek chhoti crane bhi hai. Minute `0` par **zyada se zyada ek** boat wahan bhej sakte ho.
- Wo crane boat ko minute `t[i] + d` par khatam karti hai, jahan `t[i]` usi boat ka apna time hai.
- Wo main crane ke saath saath chalti hai, aur wahan gayi boat main crane kabhi use nahi karti.

Function `leastLoss(d, t, w)` likho (Python aur C me: `least_loss`) jo ye lautaye.
