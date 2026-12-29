## Idea

Mapping integration ka wo hissa hai jo hamesha badalta rehta hai, aur jawab jaanne wale log customer ke paas baithe hain. Isliye uski jagah page par hai, hamare code me nahi. Par galat mapping raat bhar galat bills banati hai. Page aisa ho ki galat use mushkil ho: **jo Sunil ne nahi badla wo nahi badalta**, aur aadha kuch save nahi hota.

## Ek-ek kadam

**1. Jhooth bolne wala select.** `WASH` aise item par hai jo billing ne wapas le liya. Select sirf active items de, to browser ke paas chunne ko kuch nahi aur wo pehla option dikhata hai. Sunil koi doosra code badalta hai, Save dabata hai, aur form khaali wash bhi bhej deta hai: use us cheez ke liye mana kiya jaata hai jise usne chhua hi nahi, aur naram server par item gayab ho jaata. Isliye jo item wahan laga hai wo hamesha diya jaata hai:

```js
const offered = items.filter((item) => item.active || item.id === saved);
```

**2. Badlaav jaancho, poora form nahi.** Form har baar har code bhejta hai. Sirf wo dekhe jaate hain jo saved se alag hain. Warna ek withdrawn item baaki har badlaav ko rok deta.

**3. Sab ya kuch nahi.** Badlaav ek copy me jaate hain. Wo tabhi likhi jaati hai jab poori sahi ho.

**4. Mana karne par mehnat bachi rahe.** `422` ke baad ka page us se banta hai jo bheja gaya. Saved mapping se banta to ek chook ki wajah se Sunil paanch items dobara chunta.

**5. Do log, ek form.** Das baje wale page me sab codes das baje jaise hain. Gyarah baje save hota to saadhe das baje colleague ka kiya hua kaam chupchaap mit jaata. Hidden field ka version batata hai ki page purana hai. Yahan page saved mapping se banta hai: use dikhna chahiye ki kya badla.

**6. Server phir se jaanchta hai.** Page ka select ek offer hai. Request me koi bhi text aa sakta hai.

## Aam galtiyan

- Version ko number aur text ke beech compare kiya: `"7" !== 7` hamesha true hai.
- `TYRE 15"` jaisa code bina `esc` ke `name="…"` me gaya aur quote par kat gaya.
- Mana karne par bhi `200` aur ek message: script use saved samajh legi.

## Customer se kya kahoge

"Naye codes sabse upar hain. Aapse pehle kisi aur ne save kiya ho to page bata dega; kuch overwrite nahi hota."

## Poora solution

[[code-tabs]]
