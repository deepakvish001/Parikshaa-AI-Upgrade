Darzi ke paas `n` orders hain. Order `i` me `t[i]` ghante lagte hain. Wo hour 0 se bina ruke **ek time par ek order** silta hai aur koi adhoora nahi chhodta. Order ka kram wo khud chun sakta hai.

Customer `i` ko uska order taiyaar hone tak **har ghante** ke `w[i]` rupaye discount milta hai. Yaani order `i` hour `C[i]` par khatam ho to discount `w[i] × C[i]` hai.

**Sabse kam kul discount print karo, `w[0] × C[0] + w[1] × C[1] + ... + w[n - 1] × C[n - 1]`.**

Jaise `t = 1 10 100` aur `w = 1 100 2` me best plan doosra order (10 ghante), phir pehla, phir teesra silta hai. Wo hour 10, 11 aur 111 par khatam hote hain, total `100 × 10 + 1 × 11 + 2 × 111 = 1233`.

`leastFine(t, w)` function likho (Python aur C me: `least_fine`) jo sabse chhota total lautaaye. `100000` orders tak sab kram try karna namumkin hai, aur har baar saare baaki orders scan karke agla chunna bhi bahut slow hai.
