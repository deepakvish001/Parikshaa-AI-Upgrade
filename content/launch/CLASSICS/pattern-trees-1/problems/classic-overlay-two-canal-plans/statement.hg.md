Ek binary tree ko doosre ke upar rakho aur jahan dono milein wahan values jodo. Har point par naali **left** aur **right** branch me bant sakti hai, aur har point par ek number hai.

Trees root par root, left par left aur right par right rakhe jaate hain. **Merged tree banao:** jahan dono me point hai, wahan naya number dono numbers ka sum hai. Jahan sirf ek me point hai, us point ko uske number ke saath (aur uske neeche ka sab) waise hi rakho.

Dono trees ke saare nodes ek hi arrays `val`, `left`, `right` me hain, jahan `0` matlab koi node nahi. `mergeTrees(val, left, right, a, b)` likho (Python aur C me: `merge_trees`): `a` aur `b` dono trees ke roots hain (khaali tree ke liye `0`), aur ye merged tree ka root lautata hai. Tum arrays badal sakte ho. Tree bahut gehra ho sakta hai.
