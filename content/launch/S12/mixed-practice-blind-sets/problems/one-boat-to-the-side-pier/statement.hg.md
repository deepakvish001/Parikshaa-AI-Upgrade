`n` boats machhli lekar harbour me khadi hain. Main crane **ek baar me ek boat** utaarti hai, jis order me tum chaho, minute `0` se shuru, bina ruke. Boat `i` ko us par `t[i]` minute lagte hain. Jab tak uski utraai khatam nahi hoti, boat `i` har minute `w[i]` rupaye ki machhli ki value khoti hai.

Side pier par ek chhoti crane bhi hai. Tum minute `0` par **zyada se zyada ek** boat wahan bhej sakte ho. Wo crane dheemi hai: boat minute `t[i] + d` par khatam hoti hai, jahan `t[i]` usi boat ka apna time hai. Wo main crane ke saath saath chalti hai, aur wahan gayi boat main crane kabhi use nahi karti.

**Saari boats ka sabse kam mumkin total nuksaan batao.**

Function `leastLoss(d, t, w)` likho (Python aur C me: `least_loss`) jo ye lautaye.
