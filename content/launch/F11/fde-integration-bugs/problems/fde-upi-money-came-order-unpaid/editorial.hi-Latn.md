## Humne kya dekha

`/page/send` se do events, secret ek hi:

```
{"type":"paid","order":1,"amount":499,"by":"card"}               200
{"type": "paid", "order": 1, "amount": 499.00, "by": "upi"}      401
```

Secret sahi hai, warna pehla bhi fail hota. Payment page sach bol raha hai, aur hamara `401` bhi.

## Aage kya poochha

Fark kya hai? Khabar me nahi, sirf **likhne ke tareeke** me: har colon ke baad ek space, aur `499.00`. Hamari shop me ek space se kise fark pad sakta hai? Sirf signature ko. To hum use kis text se nikalte hain?

```js
isSigned(JSON.stringify(req.body), …)
```

`express.json()` body ko kab ka padh chuka hai, aur text phenk chuka hai. `JSON.stringify` ek **naya** text likhta hai: space nahi, `499.00` ki jagah `499`, `\u20b9` ki jagah `₹`. Jab tak page ittefaq se bilkul `JSON.stringify` jaisa likhta tha, dono barabar the. Ye kismat thi, aur Monday ko khatam ho gayi.

## Repair

Bytes usi pal rakhni hain jab body padhi jaati hai. Parser me iski jagah hai:

```js
app.use(express.json({ verify: (req, res, bytes) => { req.bytes = bytes; } }));
```

aur signature `req.bytes` se nikalta hai. Doosra achha tareeka: sirf is ek address ke liye `express.raw({ type: "*/*" })`, `express.json()` se **pehle**, aur check ke baad `JSON.parse`.

## Repairs jo sirf sahi dikhti hain

- **Doosri spelling bhi aazmao.** Spaces haath se jod do: `499.00` ab bhi fail, aur page ka agla version phir tod dega.
- **Signature ho to jaane do.** UPI turant chal padta hai. Ajnabi ka likha payment bhi.
- **Bytes ko ek-ek akshar karke text banao** (`latin1`). Tab tak chalta hai jab tak koi Hindi me note na likhe.
- **Puri shop ke liye `express.raw`.** Events sahi, aur `POST /orders` ab kisi ki baat nahi samajhta.

## Customer se kya kahoge

"Payment page ne kuch galat nahi kiya. Hamari jaanch is par tiki thi ki unka text kaise likha hai. Aaj se aisa nahi hai. Unse kahiye ki Monday se ab tak ke UPI events ek baar phir bhej dein, phir aapke 61 orders bina haath lagaye sahi ho jaayenge."

## Jaldi kaise dikhta

Doosri taraf ki ek asli body, byte by byte, test me rakho. Jo test apni body `JSON.stringify` se banata hai usme ye galti pehle se hai, aur wo hara rehta hai.

[[code-tabs]]
