Jars ke grid ko column dar column paar karte hue zyada se zyada total jama karo.

`m` aisles (columns) saath-saath hain, har ek me upar se neeche `n` shelves. Har shelf par ek jar hai jiski ek **taste value** hai, jo negative bhi ho sakti hai (kharab jar jo lena hi padta hai).

- **Pehli aisle ki sabse upar wali shelf** se shuru karo aur **aakhri aisle ki sabse neeche wali shelf** par khatam karo.
- Har aisle me jis shelf se ghuse ho, wahan se nikalne wali shelf tak **upar ya neeche** chalo. Raaste ka har jar lete ho, dono sire samet.
- Ek aisle me zyada se zyada `k` shelves chal sakte ho: nikalne wali shelf ghusne wali se zyada se zyada `k` door ho.
- Phir usi shelf par daayein agli aisle me jao. Kisi aisle me wapas nahi jaate.

Ye pakka hai ki `n - 1 ≤ k · m`, to safar hamesha mumkin hai.

**Sabse bada total taste value return karo.**

Function `bestGather(shelves, k)` likho (Python aur C me: `best_gather`) jo ye lautaye.
