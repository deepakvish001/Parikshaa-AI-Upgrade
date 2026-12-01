Bengaluru ke ek robotics meet me har team ek lambi seedhi rail par apna robot bhejti hai. Robot ko target mark ke jitna ho sake paas rukna hai. Ek sensor likhta hai ki har robot kahan ruka, start line se micrometres me. Negative number ka matlab robot start line ke peeche lud gaya. Target mark `t` bhi negative ho sakta hai.

Robot ka **gap** ye hai ki wo target se kitni door ruka: `|a[i] - t|`. Sabse chhote gap wala robot jeetta hai. Agar do robots ka gap same hai, ek mark se pehle aur ek uske baad, to judges **chhoti** position chunte hain.

**Jeetne wale robot ki position print karo.**

Function `nearestToTarget(a, t)` likho. Ise stop positions ka array `a` aur target `t` milte hain, aur ye `a` ki wo value lautata hai jo `t` ke sabse paas hai, tie par chhoti value. Agar kai robots theek usi jeetne wali position par ruke, to wahi position jawab hai. Baaki program input padhta hai aur tumhare function ka lautaya number print karta hai.

Hamesha kam se kam 1 robot hota hai. Har position aur target 32-bit `int` me aa jaate hain, par gap nahi aata: `-2000000000` se `2000000000` tak `4000000000` hai.
