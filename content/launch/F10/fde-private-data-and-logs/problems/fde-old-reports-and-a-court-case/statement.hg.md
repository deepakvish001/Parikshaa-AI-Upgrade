Chuno ki aaj raat kaunse purane records delete karne hain, aur unhe chhodo jinhe court case bachata hai.

Ek pathology lab apne records hamesha nahi rakh sakti. Pichhle mahine raat ke job ne wo slides bhi delete kar di jo court ne maangi thi.

**`night_clean(today, keep, records, holds)` likho.** Dates `"2026-11-30"` jaise text hain.

- `keep`: har kism kitne din rakhi jaati hai.
- `records`: har ek mein `id`, `kind`, `patient`, `made`, `amended` (aakhri sudhaar, ya `None`), aur kuch mein `of`.
- `holds`: har ek mein `case`, `patient`, `from`, `to`, `placed`, `lifted` (ya `None`).

1. Din `made` se gine jaate hain, ya `amended` se agar wo baad ka ho. 90 din ka matlab: record 90ve din tak hai aur 91ve din ki raat ko jaata hai.
2. Jo kism `keep` mein nahi hai wo kabhi delete nahi hoti: uski `id` `ask` mein jaati hai, hold ho ya na ho.
3. `of` us report ki `id` hai jiska ye record hai, jaise slide ki photo. **Iske saath wahi hota hai jo iski report ke saath**, chahe iski apni kism, dates aur patient kuch bhi kahein. Wo report `records` mein na ho to photo `ask` mein jaati hai. `of` mein jis report ka naam hai uska apna `of` nahi hota.
4. Hold us patient ke wo records bachata hai jinka `made` `from` se `to` tak ho, dono milakar. Ye `placed` wale din se `lifted` se **ek din pehle** tak laagu hai.

**Ek dict return karo:**

- `delete`: aaj raat delete hone wali `id`s.
- `held`: jo `id` holds na hote to aaj raat jaati, uske liye bachane wale holds ke `case` naam. Jo record itna purana nahi uska naam yahan nahi aata.
- `ask`: wo `id`s jinhe kisi ko dekhna hoga.
