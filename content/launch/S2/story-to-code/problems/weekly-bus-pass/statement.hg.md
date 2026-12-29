Tumhe `n` dino me har din ki bus trips ki ginti milti hai, din 1 se numbered. Tum ye khareed sakte ho:

- ek trip ka **ticket**, `c` rupees me;
- **weekly pass** `p` rupees me, jo **ek calendar week ki har trip** cover karta hai, kitni bhi hon.

Plan `n` din ka hai, din 1 se gine jaate hain. Calendar weeks fixed hain: **days 1 se 7 week 1 hain, days 8 se 14 week 2**, aur aise hi aage. Agar `n` 7 ka multiple nahi hai, to **aakhri week chhota** hota hai: usme sirf bache hue din hote hain, aur uska pass phir bhi `p` ka hai.

Har week ke liye Kiran do me se ek chunta hai: us week ki har trip ka ticket, ya ek pass. **Sabse kam total kharcha kitna hai, aur kitne weeks me pass use hota hai?** Agar kisi week ke tickets theek pass jitne hi padein, to Kiran tickets leta hai, isliye wo week pass week nahi ginta. Jis week me koi trip nahi, uska kharcha 0 hai.

Isse teen functions se likho:

- `tripsInWeek(trips, w)` week `w` ki kul trips lautata hai, 0 se gin kar (array ke days `7w` se `7w + 6` tak, ya chhote aakhri week me kam);
- `cheapestTotal(trips, c, p)` sabse kam total kharcha lautata hai;
- `passWeeks(trips, c, p)` lautata hai ki kitne weeks me pass use hota hai.

Inke aas-paas ka program input padhta hai aur dono jawab ek line par print karta hai. Prices bade hain, isliye total ke liye 64-bit integer chahiye.
