Koi pump company ki chat se poochta hai ki pump ko sardi mein kaise rakhein. Search model ko paanch paragraphs deti hai, aur paanchon ek hi baat kehte hain, har pump ke manual se ek, kahin kahin ek word badla hua. Paale wala ek paragraph chhathe number par hai aur kabhi padha nahi jaata.

Isliye jo parts ek hi baat kehte hain wo index hone se pehle ek ban jaate hain. Par do cheezein nahi honi chahiye. "Tighten to 12 Nm" aur "Tighten to 21 Nm" ke words lagbhag ek hain, aur unhe milane se pump kharab hota hai. Aur jo part rehta hai wo un sabhi pumps ke liye milna chahiye jinke liye wo likha gaya tha.

**`merge_alike(parts, share)` likho.** Har part ek dict hai jisme `id`, `model` aur `text` hain. `share` ek percentage hai.

Part ke **words**: `text` ko white space par kaato, har word ke dono siron se `.,;:()` nishaan hatao, lower case karo, aur kuch na bache to chhod do. Jo word part ke apne `model` ke lower case ke barabar hai wo `*` ban jaata hai.

Part ke **runs** uske saare lagataar teen words ka set hain. Teen se kam words wale part ka ek hi run hai: uske saare words.

Do parts **ek hi baat kehte hain** agar dono sach hon:

- unke digit (`0` se `9`) wale words wahi hain aur usi kram mein hain;
- jo runs dono sets mein hain wo dono ke saare alag runs ke kam se kam `share` percent hain.

Parts ko kram se dekho. Har ek ko **ab tak rakhe gaye** parts se milao, pehle rakhe gaye se shuru karke. Agar wo unme se kisi ke saath ek hi baat kehta hai, to usme jud jaata hai aur khud nahi rakha jaata. Warna wo rakha jaata hai.

Har rakhe gaye part ke liye ek dict wali list lautao, kram se: `id`; `also`, yaani jo IDs usme judi, kram se; aur `models`, uska apna model aur phir jude hue parts ke models, har model ek baar, usi kram mein jisme wo aaye.
