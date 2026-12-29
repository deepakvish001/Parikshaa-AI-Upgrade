## Idea

Signature **bytes** par banta hai, matlab par nahi. Purana code body ko padhkar object banata tha, `JSON.stringify` se use dobara likhta tha, aur us naye text ka signature jaanchta tha. `{"id":"pay-1","amount":1800}` ke liye dono text barabar nikal aate hain. Un saat flats ke liye nahi the: `2500.00` wapas `2500` ban jaata hai, `\u0930` khud Hindi ka akshar ban jaata hai, aur spaces gayab ho jaate hain. Paisa asli tha, signature sahi tha, aur hum use aise text se mila rahe the jo kisi ne bheja hi nahi.

"60 chalte hain, 7 nahi" is galti ki aam nishaani hai. Signature sirf kuch messages par fail ho, to secret dekhne se pehle ek sahi aur ek fail message ki raw body milao.

## Ek-ek kadam

**1. Bytes sambhaalo.** `express.raw({ type: "*/*" })` `req.body` me ek `Buffer` rakhta hai. Ye sirf is ek route ke liye hai.

**2. Kram ka dhyaan.** Body ek hi baar padhi ja sakti hai. `app.use(express.json())` route ke upar ho, to `express.raw` ki baari aane se pehle bytes ja chuke hote hain. Isliye route pehle hai, aur office ke liye `express.json()` uske baad.

**3. Pehle signature, phir JSON.** Jo body sach me collector ki hai, wahi padhne layak hai. `JSON.parse` seedhe `Buffer` le leta hai. Signed body par bhi ye fail ho sakta hai, isliye iska apna `try` hai.

## Aam galtiyan

- Text ko "lagbhag wahi" banana, kahin ek space, kahin do decimal. Agla message kisi aur tarah alag hoga.
- Jaanch se pehle `trim()`: aakhir ki line break par bhi signature bana tha.
- Poore app ke liye `express.raw`: ab office ka cash bytes ban kar aata hai.

## Customer se kya kahein

"Aapke saaton payment collector ke paas surakshit hain. Galti hamari taraf thi aur theek ho gayi; humne unse ye saat dobara bhejne ko kaha hai."

## Poora solution

[[code-tabs]]
