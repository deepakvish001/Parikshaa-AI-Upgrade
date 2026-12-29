## Idea

Do gharon me paanch kadam ek transaction nahi ban sakte. Isliye call aisi ho ki **kahin bhi ruke aur phir bheji ja sake**. Iske liye wo yaad nahi rakhti ki kahan tak pahunchi thi; wo dekhti hai. Har kadam poochta hai "kya ye ho chuka hai?" aur tabhi karta hai jab nahi hua. Phir pehli call, doosri call aur restart ke baad ki call, teeno wahi code chalati hain.

## Ek-ek kadam

**1. Pehli row me poori maang.** Society ke saath turant `asked: details` likha jaata hai. Baad ki call isi se milayi jaati hai. Gates se nahi mila sakte: failure ke baad unme se aadhe gayab hain, aur sachchi doosri koshish ko `409` milta. `isDeepStrictEqual` ko fields ke kram se fark nahi padta.

**2. Rows: dekho, phir likho.** `insertOnce` society, har gate aur admin ke liye yahi karta hai.

**3. Sender: doosre ghar se poocho.**

```js
const sender = society.sender ?? (await findSender(code)) ?? (await makeSender(code));
```

Khoya hua jawab bilkul failure jaisa dikhta hai. Hamara register kehta hai "sender nahi hai", aur sach sirf message company jaanti hai.

**4. Welcome: wahi rehne wali key.** `welcome-lotus` har try me wahi hai, isliye company use ek hi baar bhejti hai. Key me time ho to har try ek naya message hai.

**5. Ek code ki calls baari-baari.** Beech me intezaar ho to dekhna aur likhna tabhi safe hai jab koi aur wahi kaam na kar raha ho. Pichli call ka promise hi line hai; `catch` fail hui call ko agli ka raasta rokne nahi deta.

## Aam galtiyan

- **"Row hai, matlab ho gaya."** Row batati hai ki shuru hua. `state` batata hai ki poora hua, aur wo sabse aakhir me likha jaata hai.
- **Failure ke baad sab wapas lena.** Wapas lena bhi fail ho sakta hai, aur sender ke paise lag chuke hain.
- **Do servers ke saath memory wali line.** Wahan ye database ko karna hai: `code` par, aur `society` aur `gate` par unique index.

## Customer ke yahan

Sales desk ke saathi ko ek hi niyam chahiye: "Laal ho to phir dabao." Is niyam ko sach banana faayde ka kaam hai.

[[code-tabs]]
