Ek pahaadi sheher me `n` crossings hain, jinke numbers pahaad ke upar se neeche ki taraf hain. `m` one-way roads hain, aur har road neeche jaati hai: road `i` crossing `a_i` se crossing `b_i` tak jaati hai, jahan `a_i < b_i`. Do roads unhi do crossings ko jod sakti hain.

Din ki shuruaat me saari roads khuli hain. Phir traffic desk par ek ke baad ek `q` calls aati hain:

- `1 e`: road `e` badalti hai. Khuli thi to ab band hai. Band thi to ab khuli hai.
- `2 u v`: crossing `u` par khada driver poochta hai ki kya wo abhi crossing `v` tak ja sakta hai, sirf un roads se jo is waqt khuli hain.

**Har driver ko jawab do.** Jo driver pehle se `v` par hai (yaani `u = v`) use hamesha `YES` milta hai.

Function `canDrive(n, roads, calls)` likho (Python aur C me: `can_drive`) jo jawab kram se lautaye.
