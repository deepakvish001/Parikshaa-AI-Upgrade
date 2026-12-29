Photos aise sorted hain ki asli labels pehle sab 0 (theek) phir sab 1 (damaged) hain. Change point ko sabse kam worst-case labelling kharch mein dhundho.

**`cheapest_search(cost)` likho.** `cost` length `n` ka 1-D integer array hai, photo order mein: photo `i` ka label poochhne ka kharch `cost[i]` rupees. Change kahan hai koi nahi jaanta; labels sab 0 ya sab 1 bhi ho sakte hain.

Ek photo poocho, label suno, phir usse dhyan mein rakhkar agli chuno, jab tak **har** photo ka label pakka na ho. Plan ka **worst bill** change ki har jagah par uska sabse bada kharch hai.

**Do whole numbers return karo:** sabse chhota mumkin worst bill, aur wo photo (0 se) jise aisa plan **pehle** poochta hai. Kai pehli photos se ye mile to **sabse chhoti** do. Input ko mat badalna.
