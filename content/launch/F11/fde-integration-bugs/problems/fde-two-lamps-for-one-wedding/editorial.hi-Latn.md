## Humne kya dekha

Kochi ke ek lamp ke liye ek request, jahan line ek baar toot-ti hai:

```
Try 1: fetch failed                       (our log)
POST /carts/C-88/orders   201  {"cart":"C-88","orders":["W-2"]}
GET  /warehouse/orders    W-1 Brass lamp Kochi,  W-2 Brass lamp Kochi
```

Mr. Kurian ne ek baar dabaya. Humne do baar call kiya. Aur pehli call, jo "fail" hui, achhi tarah suni gayi thi: sirf uska **jawab** kho gaya.

## Aage kya poochha

Phir koshish karna sahi hai; uske bina har chhoti rukawat kharidaar tak pahunchti. Warehouse ke paas dohraayi hui call pehchaanne ka tareeka bhi hai: wahi `Idempotency-Key` aaye to pehla jawab phir milta hai. Hum key bhejte bhi hain. To wo kaam kyun nahi aati?

```js
return patiently(async () => {
  … "idempotency-key": randomUUID() …
```

Key us kaam ke **andar** banti hai jo dohraaya jaata hai. Har koshish ki nayi key, isliye warehouse ke liye har koshish naya order. Key hai, aur kuch kehti nahi.

## Repair

Key pehli koshish se purani honi chahiye. Par kitni purani? Shop ka page bhi poora cart kuch minute baad phir bhejta hai. Us doosri request me bhi key wahi honi chahiye. Yaani wo kismat se aa hi nahi sakti; wo is baat se aati hai ki hum kya mangwa rahe hain:

```js
orderFromWarehouse({ gift, to }, `${cart}/${place}`)
```

Cart ka number aur usme gift ki jagah: har koshish me wahi, aaj bhi aur das minute baad bhi, aur do ek jaise lamps ke liye alag.

## Repairs jo sirf sahi dikhti hain

- **`randomUUID()` ek line upar, koshishon se pehle.** Mr. Kurian wali shaam theek ho gayi. `502` ke baad page cart phir bhejta hai, aur jo ja chuka tha wo phir jaata hai.
- **Cart ka number hi key.** Doosre gift ko pehle ka jawab milta hai, aur wo kabhi pack nahi hota.
- **Gift aur sheher key.** Ek jaise lamps ka joda ek lamp ban jaata hai.
- **Doosri koshish hi nahi.** Kuch double nahi hota, aur kharab shaam me koi khareed nahi paata.

## Customer se kya kahoge

Mr. Kurian se: "Aapne ek baar dabaya. Hamare system ne do baar order kiya. Doosra lamp rakh lijiye ya hamare kharch par lauta dijiye; uske paise aapko wapas aa rahe hain." Maalik se: "Kharab line wali har shaam ye hua ho sakta hai. Warehouse ki list me ek minute se kam fark wale ek jaise orders dikhte hain; hum aaj use dekh rahe hain."

## Jaldi kaise dikhta

Jahan bhi code phir koshish karta hai, ye case test karo: "kaam ho gaya, par jawab kho gaya", aur ginti **doosri** taraf karo. Hamari apni list me to hamesha ek hi order tha.

[[code-tabs]]
