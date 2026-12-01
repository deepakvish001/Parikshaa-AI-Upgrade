Chalo stable counting sort haath se chalaate hain. Jaipur ke ek post office me 7 parcels hain, A se G, delivery zones 0 se 3 ke liye: A 2, B 0, C 3, D 2, E 1, F 0, G 2. **Har parcel kahan jaata hai?**

Step 1 zones ginta hai: `2 1 3 1`. Step 2 counts ko start places me badalta hai: zone 0 0 se shuru hota hai, zone 1 0 + 2 = 2 se, zone 2 2 + 1 = 3 se, aur zone 3 3 + 3 = 6 se. Step 3 parcels ko baayen se daayen rakhta hai. Har parcel apne zone ki start place leta hai, aur wo start 1 daayen khisakta hai.

| parcel | zone | place | baad me start |
|---|---|---|---|
| A | 2 | 3 | 0 2 4 6 |
| B | 0 | 0 | 1 2 4 6 |
| C | 3 | 6 | 1 2 4 7 |
| D | 2 | 4 | 1 2 5 7 |
| E | 1 | 2 | 1 3 5 7 |
| F | 0 | 1 | 2 3 5 7 |
| G | 2 | 5 | 2 3 6 7 |

Nateeja `BFEADGC` hai. Zone 2 dekho: A, D aur G usi order me aaye, aur unhone places 3, 4 aur 5 li, usi order me. Yahi stability hai, aur ye 2 chunaavon se aati hai: scan baayen se daayen chalta hai, aur har zone ka block baayen se daayen bharta hai.

Aakhri row bhi dekho. Saare 7 parcels ke baad har start value wahan hai jahan agla zone shuru hota hai: 2, 3, 6 aur 7. Zone ka start theek utni baar khiska jitne us zone me parcels hain.

Player me parcels row ka chamakta cell wo parcel hai jo rakha ja raha hai, start row ka chamakta cell uska zone hai, aur output row ka chamakta cell wahan hai jahan wo utra. Play dabane se pehle table ke aakhri 2 columns dhako aur unhe khud bharo.
