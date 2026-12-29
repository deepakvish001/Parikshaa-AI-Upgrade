## Samasya

**Har booth ki paying crossings gino, aur wo rows mat khona jinme code missing hai.**

## Samasya samjho

Query koi error nahi deti aur numbers bhi normal lagte hain. Sirf sadak ka counter batata hai ki kuch gayab hai. Do columns NULL ho sakte hain: pass, jab tag padha nahi gaya, aur cancel flag, purane booths me.

> **Note:** `<>` aur `NOT IN` NULL ko kabhi haan nahi kehte. Jawab unknown aata hai, aur `WHERE` unknown ko phenk deta hai.

## Hal tak pahuncho

Booth S1 ki 3 rows lo: TRIP pass aur flag NULL, bina tag aur flag NULL, aur bina tag aur flag `Y`. **Kyun ye example?** Har column kam se kam ek baar NULL hai, aur 1 row ko sach me jaana hai.

Purani query poochhti hai `void_fl <> 'Y'`. Pehli 2 rows ke liye ye unknown hai, isliye dono chali jaati hain, jabki dono ne paisa diya. Ilaaj ye hai ki missing value ka matlab khud batao. Missing flag matlab cancel nahi. Missing pass matlab cash wala driver, jo paisa deta hai. Ab row 1 aur 2 rehti hain aur row 3 jaati hai: 2 paying crossings, 1 bina tag.

## Code likho

`COALESCE` flag ko uska matlab deta hai. Pass ko apna `IS NULL` milta hai, brackets ke saath, kyunki `AND` pehle judta hai, `OR` baad me. `COUNT(*)` rows ginta hai aur `COUNT(pass_cd)` sirf tags, isliye dono ka antar `no_tag` hai.

[[code-tabs]]

## Jaancho aur seekho

Purani aur nayi query saath chalao aur Harpreet ko wapas aayi rows dikhao: wo unhe counter se mila sakti hain. **Time complexity:** `n` rows ka ek scan aur booths ka sort. Jab bhi kisi report me `NOT IN` ya `<>` ho, hamesha poochho ki us column me kitne NULL hain.
