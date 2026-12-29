## Idea

Jab ek program bahut se customers ke liye chalta hai, to har request par pehla sawaal hai: ye kiska hai? Jawab us cheez se aana chahiye jo **humne** di hai, us se nahi jo bhejne wale ne andar likha hai. Key humne banayi aur address me rakhi, isliye is address par aaya event isi bank ka hai. Body ka `bank` field bas wo hai jo kisi ne type kiya.

Har customer ka apna address aur bhi kaam aata hai. Ek ko band karo to baakiyon par asar nahi, aur gadbad ho to turant dikhta hai ki traffic kiska hai.

## Ek-ek kadam

**1. Key se bank.** `req.params.key` ko har bank ki `key` se milaao, aur kisi cheez se nahi. Chhota naam poster par chhapa hota hai; use jaanne wala event na bhej paaye.

**2. Teen jawab.** Anjaan key par `404`. Jo bank chhod gaya us par `410`: "yahan koi tha, ab wapas nahi aayega". Isse lab ki team samajhti hai ki address hataana hai, fault nahi dhoondhna.

**3. Har bank ki apni shelf.**

```js
const kept = new Map(banks.map((b) => [b.bank, []]));
```

Saari shelves shuru se hain, isliye khaali shelf `[]` deti hai, aur `undefined` ka ek hi matlab hai: aisa bank nahi hai. Lab ke ids aapas me nahi takraate, kyunki har bank ki apni list hai.

**4. Sirf zaroori cheez dikhao.** Jawab `id`, `type` aur `bag` se banta hai. Key program ke bahar kabhi nahi jaati.

## Aam galtiyan

- `event.bank ?? bank.bank`: dekhne me saavdhaan lagta hai, aur kal wali gadbad wapas le aata hai.
- Saare banks ke liye event `id` se event ka ek hi `Map`: Miraj ka event 12 Swargate ke event 12 ko hata deta hai.
- Key se bank dhoondh lena aur `open` dekhna bhool jaana.

## Poora solution

[[code-tabs]]
