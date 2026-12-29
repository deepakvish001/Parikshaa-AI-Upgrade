## Samasya

**Nikalo ki har bill ka kitna paisa sach mein agency ke paas raha, aur un bills ki list do jahan software kuch aur maanta hai.**

## Samasya samjho

`'PAID'` ek waqt par sach tha. Uske baad cheque bounce ho sakta hai ya refund ja sakta hai. Bank ne sab likha hai, par alag alag lines mein jo ek doosre ki taraf ishaara karti hain, aur saare amounts positive hain.

> **Note:** Jo sign data mein nahi hai woh ek rule hai jo kisi ko aapko batana padega. Jodne se pehle poocho.

## Hal tak pahuncho

Maano 90300 aaye, bill cancel hua, 90300 refund hue, aur customer ka account band hai, isliye refund laut aaya. **Kyun ye example?** Aakhri line reversal hai, phir bhi paisa ab agency ke **paas** hai. Jo har reversal ko minus leta hai woh -90300 par pahunchta hai.

**Reversal us line ko mitata hai jiski taraf woh ishaara karta hai.** Isliye use kisi sign ki zaroorat hi nahi: dono ko hata do, reversal ko bhi aur uski line ko bhi. Jo bachta hai woh khade hue credits aur refunds hain.

## Code likho

`NOT EXISTS` wapas li gayi lines hata deta hai. Refund apna bill apne credit ke through paata hai. Har line apne sign ke saath ek baar gini jaati hai, isliye 1 credit ke 2 refunds se koi nuksaan nahi. `LEFT JOIN` un bills ko rakhta hai jinki koi bank line nahi.

[[code-tabs]]

## Jaancho aur seekho

Sample mein B-402 ke paas 185000 hone chahiye aur 0 hain; B-404 ke paas 0 hona chahiye aur 40300 hain, jo agency ko wapas bhejne hain.

**Time complexity:** `B` bills aur `S` statement lines ke liye `O((B + S) log S)`, `back_to` par index ke saath.

**Aam galtiyan:** har reversal ke liye minus, credit ko dohraane wala join, aur inner join jo bina paise wale paid bills kho deta hai.
