Model ke padhe hue par log jo sudhaar karte hain unhe yaad rakho, aur jab kaafi papers ek baat kahein to usi supplier ke liye dobara lagao.

Customs broker ka ek supplier `TPE` likhta hai jahan port ko `Taiwan` chahiye, aur clerk har subah use sudhaarti hai. Yaad rakhne ki pehli koshish ne zyada seekh liya: ek total `1240` se `1340` hua, aur uske baad har sahi 1240 bigad gaya.

**Class `Memory(habits, proof)` likho.** `habits` un fields ki list hai jinme supplier ka likhne ka pakka tareeka hota hai, jaise origin, par total nahi. `proof` un papers ki ginti hai jinhe ek baat kehni chahiye.

**`fix(paper_id, field, value)`**: insaan ne is paper par ye field sudhaara hai, aur paper pehle dikhaya ja chuka hai.

- Ek paper ke ek field ke liye sirf **sabse naya** fix gina jaata hai.
- Fix ke saath supplier judta hai aur **wo jo model ne padha tha** is field mein, jab paper fix se pehle aakhri baar dikhaya gaya. Screen par kuch aur ho sakta hai.

**`show(paper)`** ko paper waisa milta hai jaisa model ne padha, `{"id", "supplier", "fields"}`. `fields` har field ka text ya `None` deta hai. Wahi paper dobara dikhaya ja sakta hai aur alag padha ja sakta hai. **Har field ke liye `{"value", "by"}` return karo**, pehle rule se jo fit ho:

1. `"person"`: isi paper ke is field ka fix hai. Uski value lo, model ab kuch bhi padhe.
2. `"habit"`: field `habits` mein hai, model ne koi text padha hai (`None` nahi), aur iske liye koi value **yaad** hai (neeche dekho).
3. `"model"`: jo model ne padha.

**Yaad:** isi supplier aur isi field ke wo saare fixes lo jo gine jaate hain, kisi bhi paper par, jahan model ne yahi text padha tha. Value tab yaad hoti hai jab kam se kam `proof` alag papers par wahi ho, chahe wo wahi text ho jo padha gaya. Kai hon to jo sabse zyada papers par hai wo jeetti hai; barabar hon to jo sabse baad mein fix hui.
