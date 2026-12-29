Har detect hui car ko ek ID do jo photo se photo uske saath chale, jaise pata rahe ki photo 7 wali car photo 6 wali hi hai.

**Track** ka ek number, aakhri box, `hits` (kul diye boxes) aur `missed` (lagaatar bina box wali photos) hai. Shuru mein koi nahi. Har photo order mein:

1. **Link.** Har zinda track ke aakhri box ka is photo ke har box se IoU lo. Jin pairs ka track aur box dono free hon, unme **sabse bada IoU** jo `line` se **kam se kam** ho use link karo; jab tak koi na bache dohraao. Tie: chhota track number, phir chhota box index.
2. **Linked track:** wo box aakhri box banta hai, `hits` + 1, `missed` = 0.
3. **Bina box wala track:** `missed` + 1. Ab `max_age` se **zyada** ho to track hamesha ke liye khatam.
4. **Bina track wala box** `hits` 1, `missed` 0 wala naya track shuru karta hai. Poore video mein naye numbers 1, 2, 3, …, box index order mein, dobara kabhi nahi.
5. Har box ke liye **report**: uske track ka number agar us track ke `hits` ab kam se kam `min_hits` hain, warna `0`.

IoU common area divide union area hai.

**`follow_cars(photos, line, max_age, min_hits)` likho.** `photos` `(m, 4)` arrays ki list hai, rows `x1, y1, x2, y2`; `m` badalta hai aur 0 ho sakta hai. Har photo ke liye `m` whole numbers ka ek array, unki list return karo. Pehle ki reports kabhi nahi badaltin. Inputs ko mat badalna.
