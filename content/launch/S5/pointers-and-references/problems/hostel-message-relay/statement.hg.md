Ganga hostel ki upar wali manzilon par notice board nahi hai, to notices zubaani chalte hain. `n` students hain, `1` se `n` tak numbered. Student `i` room `val[i]` me rehta hai (ek room share karne wale do students ka room number ek hi hai). Jab student `i` koi notice sunta hai, wo use theek ek dost, student `nxt[i]`, ko deta hai, ya kisi ko nahi agar `nxt[i]` `0` hai.

Warden `q` sawaal poochhte hain. Har sawaal me ek student `s` aur ek number `k` hai. Notice student `s` se shuru hota hai, jo use sunne wala **1st** insaan hai. 2nd insaan `nxt[s]` hai, aur aise hi aage.

**Har sawaal ke liye notice sunne wale `k`-ve insaan ka room print karo, ya `none` agar `k` log sunne se pehle notice ruk jaata hai.**

Students arrays me rakhe nodes hain: `val[i]` node `i` ki value hai, aur `nxt[i]` uska arrow, jahan `0` matlab null. Tum arrays par chal sakte ho, ya pointers (C++) ya references (Java) wale asli nodes bana sakte ho.

Function `kthValue(start, k, val, nxt)` likho (Python aur C me: `kth_value`). Ye `k`-ve insaan ka room lautata hai, ya `-1` agar koi `k`-va insaan nahi hai. Phir `-1` ke liye `none` print karo.

Kuch baatein dhyan me rakho:

- Koi notice kabhi us tak wapas nahi aata jo use pehle sun chuka hai: dena kabhi loop nahi karta.
- `k = 1` khud shuruaat hai.
- `k` students ki ginti se bahut bada ho sakta hai. Jaise hi notice ruke, ruk jao: `0` ka `nxt` kabhi mat lo.
