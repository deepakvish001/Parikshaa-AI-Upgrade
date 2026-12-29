**`n` files ka kaam karne ka order, aur kaunsi file bahar bhejni hai (agar bhejni hai), aise chuno ki total kharcha sabse kam ho.**

- Secretary minute `0` par shuru karti hai aur ek time par ek hi file karti hai, bina break ke.
- File `i` ko `t[i]` minute lagte hain. Jab tak wo poori nahi hoti, har minute `c[i]` rupaye bharne padte hain. Yaani minute `F` par poori hui file ka kharcha `c[i] × F` rupaye hai.
- Shuru karne se pehle secretary **zyada se zyada ek** file block office bhej sakti hai. Us file ka kul kharcha theek `h[i]` rupaye hota hai, aur usme koi time nahi lagta.

Function `leastLoss(n, t, c, h)` likho (Python aur C me: `least_loss`) jo ye total lautaye.
