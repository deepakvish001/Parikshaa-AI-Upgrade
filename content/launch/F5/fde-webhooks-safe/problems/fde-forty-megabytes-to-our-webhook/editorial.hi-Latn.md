## Idea

Webhook ke address par duniya ka koi bhi likh sakta hai. Signature jaanchne ke liye poori body chahiye, yaani **body tab padhi jaati hai jab hume pata bhi nahi ki bheja kisne**. Us pal bachaav ek hi hai: utna hi padho jitna ek imaandaar sender kabhi bhejta hai. Collector ke message kuch sau byte ke hote hain, to 2,048 kaafi hai. Office ki list ko zyada chahiye, aur use zyada milta hai, uske apne address par.

Poore server ki ek limit hamesha kisi na kisi ke liye galat hoti hai: list ke liye chhoti, ya webhook ke liye bahut badi.

## Ek-ek kadam

**1. Har route ka apna reader.** Parser ek middleware hai, isliye wo route me hi khada ho sakta hai:

```js
app.post("/collector/events", express.json({ type: () => true, limit: 2048 }), …)
```

`limit` me number ka matlab bytes hai. Parser pehle `Content-Length` dekhta hai aur turant mana kar deta hai. Wo header na ho, to padhte-padhte ginta hai aur ruk jaata hai.

**2. `Content-Type` kuch bhi ho.** Aam taur par `express.json()` doosre type wali body ko chhod deta hai aur `req.body` undefined rehta hai. `type: () => true` sabko padhta hai. Jis request me body hai hi nahi, usme ab bhi nahi hogi, isliye route poochhta hai.

**3. Do error, ek jagah.** Parser khud jawab nahi deta; wo error aage bhejta hai. Uska `type` batata hai kaunsa, aur `err.limit` me wo limit hoti hai jo paar hui. Ye function na ho to Express ek HTML page bhejta hai.

## Aam galtiyan

- Pehle sab padh lena aur baad me `text.length` dekhna. Tab tak memory lag chuki hoti hai, aur akshar byte nahi hote: 2,000 Hindi akshar 6,000 bytes hain.
- Lambi body par `400` dena. `413` sender ke support ko batata hai ki dekhna kahan hai.

## Customer se kya kahein

"Aapki list phir se upload hoti hai, aur payments ka address ab payment se badi har cheez ko mana karta hai."

## Poora solution

[[code-tabs]]
