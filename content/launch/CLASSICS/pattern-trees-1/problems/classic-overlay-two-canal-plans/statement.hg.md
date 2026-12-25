Harpal ke khet me paani pump se shuru hokar chhoti naaliyon me behta hai. Har point par naali **left** aur **right** branch me bant sakti hai, isliye naaliyon ka plan ek binary tree hai. Plan ke har point par ek number likha hai: wahan beej ki boriyon me kitna badlav chahiye.

Harpal ke paas do plan hain. Wo ek ko doosre ke upar rakhta hai, pump par pump, left par left aur right par right. **Merged tree banao:** jahan dono plan me point hai, wahan naya number dono numbers ka sum hai. Jahan sirf ek plan me point hai, us point ko uske number ke saath (aur uske neeche ka sab) waise hi rakho.

Dono trees ke saare nodes ek hi arrays `val`, `left`, `right` me rakhe hain, jahan `0` ka matlab hai koi node nahi. `mergeTrees(val, left, right, a, b)` likho (Python aur C me: `merge_trees`): `a` aur `b` dono trees ke roots hain (khaali tree ke liye `0`), aur ye merged tree ka root lautata hai. Tum arrays badal sakte ho. Tree bahut gehra ho sakta hai.
