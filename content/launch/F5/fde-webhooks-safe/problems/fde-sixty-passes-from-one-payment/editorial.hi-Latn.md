## Idea

Samay ki mohar ek jagah khaali chhodti hai: paanch minute tak copy kiya message pehle wale jitna hi sahi hai. **Nonce**, yaani ek hi baar use hone wala number, use band karta hai. Hum har nonce likh lete hain aur doosri baar mana kar dete hain. Dono saath chalte hain. Nonce na ho to paanch minute ki copies. Samay na ho to har nonce hamesha yaad rakhna padta. Dono hon to nonce tab bhulaya ja sakta hai jab uska message waise bhi bahut purana ho chuka ho.

## Ek-ek kadam

**1. Pehle signature.** Ajnabi ka nonce bhi likh lete, to wo doosron ke nonce pehle se bhej deta, aur asli message ko `409` milta. Wo hamari file bhi bhar sakta tha.

**2. Dekhna aur likhna ek hi kadam.** Padhne me 20 ms, likhne me 20 aur. Ek pal me aayi 60 copies sab wahi list padhtin jisme nonce nahi hai. Isliye har message pichle wale ke promise ka intezaar karta hai. `catch` ek failure ko baad walon ko rokne nahi deta.

**3. Kab tak rakhna hai.** Abhi se paanch minute nahi, **message me likhe samay se** paanch minute:

```js
const goodUntil = Date.parse(req.get("X-Pay-Time")) + FIVE_MINUTES;
```

Jis message ka samay humse 4 minute aage hai, wo 9 minute tak chalta hai. Uska nonce 5 minute baad hata dete, to chhathe minute me copy doosra pass print kar deti.

**4. Bina timer ke safaai.** Har maana gaya message list likhta to hai hi, usi waqt wo nikaal deta hai jinka samay khatam hai.

## Aam galtiyan

- Memory me `Set`: har deploy ke baad pichle paanch minute dobara bheje ja sakte hain.
- Usi flat ko doosra pass mana karna. Log sach me do khareedte hain; copy aur khareed ka fark sirf nonce batata hai.

## Customer se kya kahein

"60 copies par ab ek hi pass milta hai. Copies kisne bheji ye abhi pata nahi, isliye collector se poochhiye ki raaste me unke message kaun padh sakta hai."

## Poora solution

[[code-tabs]]
