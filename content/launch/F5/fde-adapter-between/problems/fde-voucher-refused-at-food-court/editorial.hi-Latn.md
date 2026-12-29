## Idea

Error kisi ke liye ek message hota hai. Billing ka `RC 17` billing ke apne programmers ke liye likha gaya hai. Adapter ka kaam hai har error par poochhna: **iske baare me kaun kuch kar sakta hai?** Sunita use kiya hua voucher mana kar sakti hai, isliye use saaf `409` milta hai. Billing busy ho to wo ruk sakti hai, isliye `503` aur time. Jo terminal kabhi register hi nahi hua, uska wo kuch nahi kar sakti, isliye use ek shaant sentence aur phone par bataane ke liye ek number milta hai, aur details *humein*.

## Ek-ek kadam

**1. Pehle tay karo ki jawab hai bhi ya nahi.** Status, body padhna aur JSON, ye sab `RC` se pehle aate hain. Pehle text padhne se notice wala page log ke liye bach jaata hai:

```js
const text = await answer.text();
if (answer.status !== 200) throw new Error(`status ${answer.status}: ${text}`);
return JSON.parse(text);
```

`500` jisme `"RC": "00"` ho, success nahi hai. Bahar aur andar ki baat na mile to snack mat do.

**2. Band table, aur ek `default`.** Sirf un codes ko apna jawab milta hai jinhe hum samajhte hain. Baaki sab, wo bhi jo billing agle mahine banayega, `502` par khatam hote hain.

**3. `40` ka matlab `401` kyun nahi.** `401` counter se kehta hai: *tum* login nahi ho. Counter ka program Sunita ko baar-baar login page par bhejta. Jo key mana hui wo hamari hai, isliye counter ke liye ye bas hamare peeche ki gadbad hai.

**4. Ek number, do jagah.** `ref` jawab me bhi hai aur log ki line me bhi. Sunita uska pehla hissa padh deti hai, help desk ko terminal seconds me mil jaata hai, aur kisi ka mobile number kabhi screen par nahi aata.

## Aam galtiyan

- `200` par bharosa karke aise jawab se `AMT` padhna jisme wo hai hi nahi.
- `{"error": said.MSG}`: jaldi ho jaata hai, aur kisi anjaan ka phone number dikha deta hai.
- `ref` banana par log me kabhi na likhna.

## Poora solution

[[code-tabs]]
