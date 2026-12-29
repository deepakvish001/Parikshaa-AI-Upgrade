## Idea

Manzoori ki keemat tabhi hai jab chaar baatein sach hon: sahi insaan ne di, theek usi cheez ke liye jo usne dekhi, ek baar, aur baad me padha ja sake ki wo kaun tha. Do buttons wali table inme se ek bhi nahi deti. Chaaron `POST` me rehti hain.

## Ek-ek kadam

**1. List aur faislon se pehle gate.** `/held` par ek function poochhta hai ki kaun hai. Page apne bills ke buttons sirf shisht-achaar me nahi dikhata. Request haath se koi bhi bhej sakta hai, isliye `decidable` dobara poochhta hai.

**2. Jo dekha tha wo click ke saath jaata hai.** Hidden field me page wala discount hai. Front office ne tab se badal diya ho to numbers alag honge, aur manager dobara dekhegi. Wo 15% ko haan kehti hai, "B-31 abhi jo bhi hai" ko nahi.

**3. Pehle le lo, phir bhejo.** Billing ko 60 ms lagte hain, aur is beech doosra manager bill ko held paata. Isliye state pehle `await` se **pehle** badalta hai:

```js
updateBill(bill.id, { state: "sending", decidedBy: person.id });
await sendToBilling(bill);
```

`getBill` se `updateBill` tak koi intezaar nahi hai, isliye beech me doosri request nahi aa sakti. Doosre manager ko `409` milta hai, pehle ke naam ke saath. Usi pal ka reject bhi isi deewar se takraata hai.

**4. Fail ho to wapas do.** Billing band ho to bill phir se held hona chahiye. Jo bill `sending` me reh gaya wo kisi list me nahi hai, aur customer counter par khada hai.

**5. "Nahi" ko wajah chahiye.** Leena ko customer se kuch kehna hai. Sirf space wali wajah koi wajah nahi.

## Aam galtiyan

- `approved` bhejne ke baad likha, aur pehle kuch nahi: jaanch sahi hai, par 60 ms jaldi.
- `approved` bhejne se pehle likha aur kabhi wapas nahi liya.
- Page button chhupata hai, route poochhta nahi, aur manager apna hi discount approve kar deta hai.

## Ye kya nahi sambhaalta

Server tab ruk jaaye jab bill `sending` me ho, to kisi ko pata nahi ki billing ke paas wo pahuncha ya nahi. Agli shuruaat par aise bills ki list banao aur har ek ke baare me billing se poochho. Server ki kai copies hon to "held → sending" database me ek hi shart wala update hona chahiye.

## Customer se kya kahoge

"Do managers ek hi pal me dabaa sakte hain. Ek faisla karta hai, doosra padhta hai ki wo kaun tha."

## Poora solution

[[code-tabs]]
