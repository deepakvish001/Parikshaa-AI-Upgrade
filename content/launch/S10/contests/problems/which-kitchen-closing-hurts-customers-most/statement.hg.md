Ek sheher me `n` junctions hain jo **one-way** roads se jude hain; har road par ride ke kuch minute lagte hain. Kuch junctions par kitchen hai. Junction `i` par `customers[i]` customers intezaar kar rahe hain.

Har customer ko us kitchen se serve kiya jaata hai jo roads ki direction me chalkar uske junction tak sabse jaldi pahunchti hai. Kitchen wale junction ke customer ko `0` minute lagte hain. Jin customers tak aaj koi kitchen nahi pahunch sakti, unhe chhod do.

Control room poochta hai: agar **theek ek kitchen** band ho jaaye to kitna bura hoga? Uska damage do numbers hain:

- **stranded**: wo customers jin tak pehle pahuncha ja sakta tha, ab nahi;
- **extra**: jin customers tak ab bhi pahuncha ja sakta hai, unke delivery minutes me kul badhotri.

**Wo kitchen batao jiske band hone se sabse zyada damage hota hai.** Zyada stranded customers zyada bura hai. Stranded barabar ho to zyada extra minutes zyada bura hai. Dono barabar hon to sabse chhota junction number lo.

Function `worstClosure(n, customers, kitchens, roads)` likho (Python aur C me: `worst_closure`) jo kitchen ka junction, uska stranded count aur extra minutes lautaye.
