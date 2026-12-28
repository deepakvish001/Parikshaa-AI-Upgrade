Ek parcel company ke paas dibbon ki `n` photos hain jinke label nahi hain. Ek model unhe pehle hi kram mein laga chuka hai, sabse kam tute dikhne wale dibbe se sabse zyada tute dikhne wale tak. Is **kram** par sabko bharosa hai: asli labels pehle sab 0 (theek) hain aur phir sab 1 (toota). Badlaav kahan hai, koi nahi jaanta. Wo kahin bhi ho sakta hai, isliye saare labels 0 ya saare 1 bhi ho sakte hain.

Photo `i` ka label jaanne ke liye worker ko dibbe tak jaana padta hai, aur iska kharch `cost[i]` rupaye hai. Tum ek photo chunte ho, uska label sunte ho, phir use dhyaan mein rakh kar agli chunte ho, aur tab tak chalte ho jab tak **har** photo ka label pakka na ho jaaye.

Har plan ka ek **sabse bura bill** hota hai: badlaav ki saari jagahon mein uska zyada se zyada kharch. Achha plan is sabse bure bill ko jitna ho sake chhota rakhta hai.

**`cheapest_search(cost)` likho.** `cost` lambai `n` ka 1-D integer array hai, photos ke kram mein. Do poore numbers return karo: sabse chhota mumkin sabse bura bill, aur wo photo (0 se gini hui) jiske baare mein us plan mein **sabse pehle** poochna hai. Agar kai pehli photos us bill tak pahunchti hain, to **sabse chhota** number return karo. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
