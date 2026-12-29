Ek pathology lab apne records hamesha ke liye nahi rakh sakti, isliye raat ka ek job purane records delete karta hai. Pichhle mahine usne wo slides bhi delete kar di jo court ne maangi thi. Tumhare version ko pata hona chahiye ki kise haath nahi lagana hai.

**`night_clean(today, keep, records, holds)` likho.** Dates `"2026-11-30"` jaise text hain.

**Records.** Har ek mein `id`, `kind`, `patient`, `made` aur `amended` (aakhri sudhaar ka din, ya `None`) hai. `keep` batata hai ki har kism kitne din rakhi jaati hai. Din `made` se gine jaate hain, ya `amended` se agar wo baad ka ho. 90 din ka matlab: record 90ve din tak hai aur 91ve din ki raat ko jaata hai.

- Jo kism `keep` mein nahi hai wo kabhi delete nahi hoti: uski `id` `ask` mein jaati hai, chahe hold ho ya na ho.
- Kuch records mein `of` hai, yaani us report ki `id` jiske wo hain, jaise slide ki photo. **Aise record ke saath wahi hota hai jo uski report ke saath**, chahe uski apni kism, dates aur patient kuch bhi kahein. Wo report `records` mein na ho to photo `ask` mein jaati hai. `of` mein jis report ka naam hai uska apna `of` nahi hota.

**Holds.** Har ek mein `case`, `patient`, `from`, `to`, `placed` aur `lifted` (ya `None`) hai. Ye us patient ke wo records bachata hai jinka `made` `from` se `to` tak ho, dono din milakar. Ye `placed` wale din se `lifted` se **ek din pehle** tak laagu hai.

Ek dict return karo jiske teen hisse hain:

- `delete`: aaj raat delete hone wali `id`s.
- `held`: har us `id` ke liye jo holds na hote to aaj raat delete ho jaati, use bachane wale holds ke `case` naam. Jo record abhi itna purana nahi hai uska naam yahan nahi aata.
- `ask`: wo `id`s jinhe kisi ko dekhna hoga.
