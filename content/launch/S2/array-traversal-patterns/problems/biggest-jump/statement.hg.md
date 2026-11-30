Sriharikota ke paas ek test centre me engineers ek rocket part ko test rig par hilaate hain. Ek sensor har second part ki position likhta hai, zero mark se micrometres me. Positive number mark ke upar hai, aur negative number mark ke neeche.

**Jump** do paas-paas wali readings ke beech ka badlaav hai. Upar ka jump aur neeche ka jump, agar size same hai, to barabar bade hain: `500` se `-300` tak `800` ka jump hai, aur `-300` se `500` tak bhi.

**Do padosi readings ke beech sabse bada jump kitna hai?**

Function `biggestJump(a)` likho. Ise readings ka array `a` milta hai, aur ye `|a[i] - a[i - 1]|` ki sabse badi value lautata hai. Baaki program input padhta hai aur tumhare function ka lautaya number print karta hai.

Hamesha kam se kam 2 readings hoti hain. Har reading 32-bit `int` me aa jaati hai, par jump nahi aata: `-2000000000` se `2000000000` tak `4000000000` ka jump hai. Agar saari readings barabar hain, to jawab 0 hai.
