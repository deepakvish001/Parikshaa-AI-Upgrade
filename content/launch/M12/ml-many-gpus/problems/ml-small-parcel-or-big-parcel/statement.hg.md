`k` sheds mein se har ek ke paas `S` MB ki apni table hai. Saari tables ka shape ek hi hai. Ant mein har shed ke paas in sabka **sum** hona chahiye. Iske do tareeke hain.

Ek shed se doosre tak `x` MB ka parcel bhejne mein `a + x / B` ms lagte hain: belt shuru karne ke `a`, phir har ms mein `B` MB. Shed ke paas jo hai usme `x` MB ka parcel jodne mein `c · x` ms aur lagte hain. Sheds ke alag alag jode ek hi samay par kaam kar sakte hain. Round tab khatm hota hai jab uske saare parcel pahunch jaayen aur, jahan zaroori ho, jud jaayen. Phir agla round shuru hota hai.

**Knock-out tareeka.** Har round mein jo sheds abhi khel mein hain wo jode banate hain. Jode mein se ek apna sab kuch, `S` MB, doosre ko bhejta hai, jo use jodta hai; bhejne wala phir bahar hai. Khel mein ginti odd ho to ek shed intezaar karta hai aur andar rehta hai. Ye tab tak chalta hai jab tak ek shed ke paas poora sum na ho. Phir sum wapas bahar jaata hai: har round mein jis shed ke paas sum hai wo poore `S` MB ek aise shed ko bhejta hai jiske paas nahi, jab tak sabke paas na ho. Wapsi mein kuch jodna nahi hota.

**Circle tareeka.** Sheds ek circle mein khade hain aur har table `S / k` MB ke `k` barabar tukdon mein kati hai. Har round mein har shed ek tukda agle shed ko bhejta hai. Pehle `k - 1` rounds mein aane wala tukda joda jaata hai; uske baad ke `k - 1` rounds mein use sirf jagah par rakha jaata hai.

**`belt_times(k, a, B, c, sizes)` likho.** `sizes` `S` ki values ka 1-D float array hai. Har size ke liye knock-out tareeke ka time, har size ke liye circle tareeke ka time, dono arrays mein, aur **switch size** return karo: sabse chhota `S ≥ 0` jis par dono tareeke barabar time lete hain. `k = 1` par kuch nahi bhejna, isliye dono times aur switch size 0 hain. `S = 0` wali table bhi apne parcel bhejti hai, aur har ek ka `a` tab bhi lagta hai.

Pehle kaagaz par nikaalo. `k` bada ho sakta hai, aur sizes bahut saare.
