## Humne kya dekha

Jaipur ke naam se ek parcel bheja, aur courier ne likha:

```
{"parcel":"SP-1","branch":"surat","fragile":false,"to":"Meenal","pin":"411004"}
```

Tablet kehta hai `jaipur`, courier kehta hai "hume kisi ne bataya nahi". Dono sach bol rahe hain. To baat beech me khoti hai, aur beech me sirf hamara server hai.

## Aage kya poochha

`GET /courier/last-call` dikhata hai ki doosri taraf kya nikla: `x-api-key` aur `content-type` hain, `x-branch` nahi. Wo do hum khud likhte hain; jo gayab hai use hum copy karte hain. To shak copy karne par hai:

```js
const value = req.headers["X-Branch"];   // undefined, always
```

HTTP ko header ke naam me bade-chhote akshar se fark nahi padta. Isliye Node unhe **sab chhote aksharon me** likhta hai: value `x-branch` ke neeche padi hai. JavaScript ke object ko fark padta hai, aur wo chupchaap `undefined` de deta hai. Phir `if (value)` use aaram se chhod deta hai.

Wapsi ka raasta chalta hai, aur isi se galti chhup jaati hai. `answer.headers.get("X-Parcels-Left")` saade object se nahi, ek `Headers` se poochhta hai, aur uska `get` har spelling maanta hai.

## Repair

Request ke liye Express ke paas bhi aisa hi sawaal hai:

```js
const value = req.get(name);
```

Isse teeno naam ek saath theek ho jaate hain. Saturday ki do van bhi yahi galti thi: `Idempotency-Key` bhi kabhi pahunchi hi nahi.

## Repairs jo sirf sahi dikhti hain

- **Sirf `X-Branch`.** Shikayat me wahi naam hai, to use haath se theek kar diya. Doosri van ab bhi aati hai, aur kaanch bina chetavni ke jaata hai.
- **Sab kuch aage bhej do.** Tab hamare staff ki cookie doosri company tak jaati hai. Kya jaane dena hai uski list sahi thi; galat sirf dhoondhna tha.
- **Teeno hamesha bhejo.** Jo counter kuch nahi kehta wo ab `undefined` text bhejta hai, aur courier isi naam ki branch ka bill khol deta hai.

## Customer se kya kahoge

"Aapka tablet sahi tha. Branch hamare server par raaste me gir rahi thi. Ab se Jaipur ke parcel Jaipur ke bill par honge; December ke liye hum courier ko list bhej rahe hain."

## Jaldi kaise dikhta

Relay me har us header ka test likho jise paar jaana hai, aur doosre sire par aisa server rakho jo dikhaye ki kya pahuncha. Aur branch gayab ho to log me ek line aaye: jo default paise kharch karwata hai use chup nahi rehna chahiye.

[[code-tabs]]
