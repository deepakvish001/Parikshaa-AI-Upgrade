Ek library apna catalogue **editions** mein chhaapti hai. Har edition ka ek number hota hai aur har shelf ki copies ki ginti. Kuch threads naye edition banate hain aur usi waqt doosre threads board padhte hain.

**Class `Board` likho** (aur apni ek class jo `Edition` implement kare).

- `boolean publish(int number, int shelves, IntUnaryOperator copiesOf)` edition banata hai. Wo har shelf `i` ke liye, `0` se `shelves - 1` tak isi order mein, `copiesOf.applyAsInt(i)` theek ek baar call karta hai. Ek call mein kaafi time lag sakta hai.
- Edition poora banne par board par **tabhi** lagta hai jab uska number us pal board wale number se **strictly bada** ho. Board par laga to `true` return karo.
- `Edition current()` board wala edition return karta hai, ya `null` agar abhi koi nahi hai.

Reader ko sirf **poore** edition dikhne chahiye. Jo edition reader ke paas aa chuka hai wo **kabhi nahi badalna** chahiye. Jab ek edition ban raha ho, tab `current()` aur doosri `publish` calls ko uske liye rukna nahi padna chahiye.

Class ke aas paas ka program likha hua hai. `copiesOf` ki kuch calls ke dauraan wo ek aur thread chalata hai jo board dekhta hai, ya pehle ek rival edition publish karta hai, aur us thread ka wait karta hai. Ant mein wo apne rakhe hue har edition ko ek baar phir padhta hai.
