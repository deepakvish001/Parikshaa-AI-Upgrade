## Idea

Kisi integration ke aadhe sawaal yahi hote hain: "aaya kya, aur tumne uska kya kiya?" Agar jawab sirf developer de sakta hai, to jab tak customer hai wo developer aap ho. Jo aaya uski ek seedhi list ye sawaal unhi logon tak pahuncha deti hai jinse poochha jaata hai.

Do cheezein list ko bharose layak banati hain: event usme kaam shuru hone se **pehle** aa jaata hai, aur failure apni wajah ke saath usme hota hai.

## Ek-ek kadam

**1. Likho, phir kaam karo, phir row poori karo.** Row `working` state ke saath jaati hai aur `handle` khatam hone par badalti hai. Jo row sirf ant me banti, wo atke hue events kabhi nahi dikhati, aur support unhi ke baare me poochhta hai.

**2. Do padhne wale, do jawab.** Lab ko `500` milta hai taaki wo phir koshish kare, par wajah nahi. Support ko `error.message` milta hai.

**3. Row naam le kar banao.** Chhe fields ke naam likhe hain; donor ko hataana kisi ko yaad nahi rakhna padta. Kal lab address wala field jode to wo yahan apne aap nahi dikhega.

**4. Pehle chuno, phir kaato.**

```js
const found = rows.filter(/* before, bag, state */).reverse();
const events = found.slice(0, limit);
```

Ulta karo to "fail hue events" ka matlab "aakhri 20 me se fail hue" ho jaata hai, aur support khaali list ko achhi khabar samajhta hai.

**5. Page jo apni jagah rahe.** Support padh raha hota hai aur naye events aate rehte hain. `?page=2` se har row neeche khisakti aur kuch do baar dikhti. `before` page ko ek row se baandhta hai. `older` me number tabhi hai jab `found` page se lamba ho.

## Aam galtiyan

- Page bhara ho to har baar `older` dena: theek 20 rows par wo khaali page par le jaata hai.
- `Number(limit) || 20`: typing ki galti chhup jaati hai, aur `limit=0` 20 rows deta hai.
- Row me `{...event, state}`: donors ke naam aur phone number support ki screen par.

## Poora solution

[[code-tabs]]
