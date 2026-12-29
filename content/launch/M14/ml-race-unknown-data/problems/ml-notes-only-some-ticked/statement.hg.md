Kuch ticked khoyi-cheez wali parchiyon aur bina tick walon se seekh kar, **har bina tick parchi ke liye batao ki wo khoyi cheez ki hai ya nahi**.

**`find_wanted(ticked, others)` likho.** Dono notes ki lists hain, note words ki list. `others` ki har note ke liye order mein ek number return karo: khoyi cheez ki ho to 1, warna 0.

Data ke baare mein:

- Ek volunteer ne khoyi-cheez wali parchiyon par random tick lagaya, phir chala gaya. To har tick wali khoyi cheez ki hai, par bina tick wali dono mein se koi bhi.
- Aisi koi parchi nahi jo pakka khoyi cheez ki *na* ho.
- Kitni bina tick parchiyan chahiye koi nahi jaanta: paanch mein ek ya do mein ek, case ke hisaab se.
- Words ki jagah manghadant words hain, har case mein naye; case ke andar ek word hamesha wahi.
- Kai words sab use karte hain; log alag cheezein khote hain aur alag wajahon se likhte hain.

File ke saare cases par, $TP$ chahiye wali jinhe 1 lagaya, $FP$ na chahiye jinhe 1, $FN$ chahiye jinhe 0:

$$F_1 = \frac{2 \cdot TP}{2 \cdot TP + FP + FN}$$

$F_1$ **kam se kam 0.83** par accept. Sample jawab hamare solution ke hain; tumhare alag ho sakte hain. Case ke pehle do numbers ticket receipt hain, clue nahi.
