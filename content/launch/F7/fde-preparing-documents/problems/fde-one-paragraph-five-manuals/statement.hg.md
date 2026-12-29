Manual ke jo parts ek hi baat kehte hain unhe ek part bana do, aur unke saare pumps ke naam rakho.

Pump company ki chat ko ek hi baat kehne wale paanch paragraphs milte hain, har pump ke manual se ek, aur paale wala chhatha wo kabhi nahi padhti. Par "Tighten to 12 Nm" aur "Tighten to 21 Nm" nahi milne chahiye.

**`merge_alike(parts, share)` likho.** Har part ek dict hai jisme `id`, `model` aur `text` hain. `share` ek percentage hai.

- Part ke **words**: `text` ko white space par kaato, har word ke dono siron se `.,;:()` hatao, lower case karo, khaali ho to chhod do. Jo word part ke apne `model` ke lower case ke barabar hai wo `*` ban jaata hai.
- Part ke **runs**: uske saare lagataar teen words ka set. Teen se kam words wale part ka ek hi run hai: uske saare words.

Do parts **ek hi baat kehte hain** agar

- unke digit (`0` se `9`) wale words wahi hain aur usi kram mein hain, **aur**
- dono sets mein aane wale runs, dono ke saare alag runs ke kam se kam `share` percent hain.

Parts ko kram se lo. Har ek ko **ab tak rakhe gaye** parts se milao, pehle rakhe gaye se shuru karke. Jo pehla wahi baat kehta hai, part usme jud jaata hai; koi na ho to part rakha jaata hai.

**Har rakhe gaye part ke liye ek dict wali list return karo, kram se:** `id`; `also`, jo IDs usme judi, kram se; aur `models`, uska apna model, phir jude hue parts ke, har ek ek baar, usi kram mein jisme wo aaye.
