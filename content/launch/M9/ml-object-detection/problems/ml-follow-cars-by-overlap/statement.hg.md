Detector road camera ki har photo mein cars dhoondh leta hai, par use nahi pata ki photo 7 ki car wahi photo 6 wali car hai. Har car ko ek number do jo uske saath chale.

Ek **track** ke paas ek number hai, wo box jahan wo aakhri baar dikha, `hits` (kul kitne box mile) aur `missed` (lagataar kitni photos bina box ke gayi). Shuru mein koi track nahi hai. Har photo ke liye, kram se:

1. **Jodo.** Har zinda track ke aakhri box ka is photo ke har box ke saath IoU lo. Jin pairs mein track aur box dono abhi free hain, unmein se **sabse bade IoU** wala pair jodo, jab tak wo **kam se kam** `line` ho. Koi pair na bache tab tak dohrao. Tie: chhota track number, phir chhota box index.
2. **Juda hua track:** ye box uska aakhri box ban jaata hai, `hits` 1 badhta hai, `missed` 0 ho jaata hai.
3. **Bina box ka track:** `missed` 1 badhta hai. Agar ab wo `max_age` se **bada** hai, to track khatam, aur kabhi wapas nahi aata.
4. **Bina track ka box** naya track shuru karta hai, `hits` 1 aur `missed` 0 ke saath. Naye tracks ko poore video mein agle numbers 1, 2, 3, … milte hain, box index ke kram mein. Koi number do baar nahi lagta.
5. **Report**, photo ke har box ke liye: uske track ka number, agar us track ka `hits` ab kam se kam `min_hits` hai, warna `0` (abhi pakka nahi).

Yahan IoU ka matlab hai common area divide by dono boxes ka milkar ghera hua area.

**`follow_cars(photos, line, max_age, min_hits)` likho.** `photos` `(m, 4)` shape ke arrays ki list hai, rows `x1, y1, x2, y2`; `m` har photo mein badalta hai aur 0 bhi ho sakta hai. Ek list return karo jismein har photo ke liye `m` whole numbers ka ek array ho. Purani reports baad mein kabhi nahi badalti. Inputs ko mat badalna.
