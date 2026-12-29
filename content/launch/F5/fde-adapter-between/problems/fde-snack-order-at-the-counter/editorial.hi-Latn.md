## Idea

Adapter ek border hai. Ek taraf hamare words chalte hain, doosri taraf unke, aur **koi code bina translate hue border paar nahi karta**. Isliye do functions likho, har disha ka ek, aur routes bas unhe call karein. Agle saal billing kisi field ka naam badle to ek function badlega, counters ko pata bhi nahi chalega.

## Ek-ek kadam

**1. Ek table, do dishayein.** `codes.json` hamare word se unke code tak jaata hai. Wapsi ke liye use shuru me ek baar ulta kar lo:

```js
new Map(Object.entries(table).map(([word, code]) => [code, word]));
```

Doosri table haath se kabhi mat likho: ek din dono alag ho jaayengi. `Map` me `3` number hi rehta hai, object me key `"3"` ban jaati.

**2. `S11F12` ko todna.** `S` ke baad ke saare digits screen hain, baaki seat: `/^S(\d+)(.+)$/`. "Doosra character" lena screen 10 aane tak hi chalta hai.

**3. Text ke rupaye se paise.** `Number("1136.10") * 100` hota hai `113609.99999999999`. Ise round karna hai, kaatna nahi.

**4. Do tarah ka unknown.** Jo word *hum* nahi jaante wo bhejne wale ki galti hai: `400`, billing tak baat pahunchne se pehle. Jo code *unhone* kal raat joda, usme yahan kisi ki galti nahi. Use `waiting` dikhaya to ladka cancel ho chuke snack ke liye daudega; poori list fail ki to baaki orders bhi chhup jaayenge. Isliye field `unknown` kehta hai, aur code log me rehta hai, us insaan ke liye jo use table me jodega.

## Aam galtiyan

- `ours.status.get(code) ?? "waiting"`: andaaza jo sach jaisa dikhta hai.
- Anjaan snack ko waise hi aage bhej dena, is ummeed me ki billing mana kar dega.
- POST me codes badalna, par filter `?status=` me bhool jaana.

## Poora solution

[[code-tabs]]
