## Samasya

**3 route tables mein se har ek ka size, uska aakhri badlaav, aur kitni recent trips aise route par chali jise woh table jaanti hai, ye dikhao.**

## Samasya samjho

Purana database apni mari hui tables ko bhi rakhta hai. Koi "safe rehne ke liye" copy bana leta hai, koi naya version shuru karke aadhe mein chhod deta hai, aur koi kuch hatata nahi. Naam se chunoge to shayad aisi table par kaam karoge jo 2011 mein mar chuki thi.

3 nishaan madad karte hain, kamzor se mazboot tak:

- Naam: iski keemat lagbhag kuch nahi.
- Aakhri badlaav ki date: behtar, par copy karne wala ek program saari rows par ek hi din laga deta hai.
- Roz ka kaam: is mahine type hui trips sirf unhi routes par ho sakti hain jo abhi hain.

> **Note:** "Recent" ko sabse baad ki trip se naapo, aaj se nahi. Database ki copy hafton purani ho sakti hai, aur tab aaj ki date se kuch nahi milta.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein `RT_MST_NEW` ka naam sabse naya hai aur date bhi, par woh 3 mein se sirf 1 trip ko jaanti hai. `RT_MST` sabko jaanti hai.

Ek table lo. Bina `GROUP BY` ke `COUNT(*)` aur `MAX(upd_on)` hamesha 1 row dete hain, khaali table ke liye bhi: 0 aur NULL. Trips ke liye haan ya na wala sawaal poocho: kya ye route table mein hai? `IN` ko farak nahi padta ki route 2 rows par hai.

Phir baaki 2 tables ke liye wahi likho, aur jawabon ko upar-neeche jod do.

> **Note:** Pehle tables ko jod kar naam se group karein to khaali table ki koi row hi nahi hoti, aur woh gir jaati hai. Doosra tab naamon ki pakki list se use wapas laata hai.

## Code likho

Pehla tab 3 chhoti queries likhta hai. Doosra lists ko upar-neeche jodta hai, aur trips ko sirf alag-alag routes se join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Khaali table, sabse baad ki trip se theek 29 aur 30 din pehle ki trip, aur mare hue routes ki purani trips try karo.

**Time complexity:** `T` trips aur `R` route rows ho to `O(T log R + R log R)`: sabse baad ka din dhoondhne ke liye ek pass, aur har recent trip ke liye ek lookup.

**Ye mat poocho ki kis table ka naam naya hai. Poocho ki roz ka kaam kis se mel khaata hai, aur customer ko woh number dikhao.**
