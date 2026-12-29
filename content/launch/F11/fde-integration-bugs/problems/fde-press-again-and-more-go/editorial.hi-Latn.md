## Humne kya dekha

Baarah packed orders, 501 se 512. Ek baar dabaane ke baad `GET /courier/day`:

```
taken: 501 502 503 504 505   511 512
```

Ye koi bhi saat nahi hain: paanch ka ek poora block gayab hai, 506 se 510. Paanch ke block se pages ki boo aati hai.

## Aage kya poochha

Loop page 1 maangta hai, us par kaam karta hai, phir page 2 maangta hai. Har kadam apne aap me sahi hai. To page 2 maangte waqt list kaisi dikhti hai?

| | page 1 | page 2 | page 3 |
|---|---|---|---|
| shuru me | 501 se 505 | 506 se 510 | 511, 512 |
| paanch `sent` hone ke baad | 506 se 510 | 511, 512 | |

List me sirf **packed** orders hain. Hamara apna kaam paanch hata deta hai, baaki sab upar khisakte hain, aur 506 se 510 page 1 par aa jaate hain, jo hum padh chuke hain. Kisi ne unhe chhoda nahi; wo hamari peeth peeche khisak gaye.

Shaant din me ek hi page hota hai. Isliye tab "sab theek" rehta hai.

## Repair

Pehle padho, phir kaam karo. Page palat-te waqt kuch nahi badalta:

```js
const orders = await everyPackedOrder();
for (const { no, pin } of orders) …
```

Mark karna loop ke andar hi rehta hai, har parcel ke turant baad. Aathve par line toote to saat mark ho chuke hain.

Ek aur sahi tareeka: aakhri page se pehle page ki taraf jao. Aakhri page se jo jaata hai wo uske pehle ka kuch nahi khiskaata.

## Repairs jo sirf sahi dikhti hain

- **Ek page par das.** Baarah orders me phir se gap banta hai, bas thoda aage.
- **Page 1 hi padhte raho jab tak khaali na ho.** Khayaal achha hai, jab tak courier uske paancho mana na kar de. Wo wahin rehte hain, page 1 kabhi nahi badalta, aur peeche ke sab intezaar karte hain.
- **Khud hi phir dabaate raho jab tak kuch jaana band na ho.** Parcel chale jaate hain, aur courier se Leh ke usi ghar ke liye teen baar poochha jaata hai.
- **Jama karo aur ant me sab mark karo.** Beech me line toote to liye hue parcel mark nahi hote aur doosri baar jaate hain.

## Customer se kya kahoge

"Hum list padh rahe the aur wo chhoti hoti ja rahi thi, isliye ek page chhoot jaata tha. Ab hum pehle use ant tak padhte hain. Ek baar dabaana kaafi hai, 250 me bhi."

## Jaldi kaise dikhta

Jab bhi koi loop pages palte, poochho: kya andar ka kaam wahi cheez badalta hai jisse list chuni jaati hai? Aur test teen pages se karo, ek se nahi.

[[code-tabs]]
