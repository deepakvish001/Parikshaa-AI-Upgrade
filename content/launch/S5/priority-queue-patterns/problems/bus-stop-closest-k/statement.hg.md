Har subah ek school van Nagpur ke Sunrise Public School ke liye students uthaati hai. Saare `n` students ek lambi seedhi sadak par rehte hain. Student number `i` (roll number, 1 se `n` tak) sadak par point `h[i]` par rehta hai, school gate se metres me naapa hua: negative number matlab ghar gate ke west me hai, positive matlab east me.

Aaj van sirf ek baar rukegi, point `T` par, aur usme `k` seats hain. Driver, Salim bhai, seats un `k` students ko dete hain jo **stop ke sabse paas** rehte hain. Student `i` ki doori `|h[i] - T|` hai.

Agar do students ki doori barabar hai, to **chhote roll number** wale ko seat pehle milti hai.

**Jin `k` students ko seat milti hai unke roll numbers print karo, sabse paas wala pehle.** Barabar doori wale students badhte roll number me print hote hain.

Function `closestK(h, T, k)` likho (Python aur C me: `closest_k`), jo `k` roll numbers isi kram me lautata hai.

Points ek doosre se bahut door ho sakte hain, dono taraf `1500000000` metres tak, to doori `3000000000` tak pahunch sakti hai. Ye 32-bit `int` me fit nahi hoti: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
