## Idea

Progress wo cheez nahi jo jawab dete waqt nikaali jaaye. Use **kaam khud likhta jaata hai**. Har print ke baad job likhta hai ki kya nikla, aur `GET /jobs/:id` sirf wahi padhta hai. Yahan nikle hue prints ki list hi wo note hai: uski length `printed` hai, aur ant me wahi list result hai. Ek hi jagah, isliye dono me kabhi farak nahi aa sakta.

## Ek-ek kadam

**1. Print ke baad likho, pehle nahi.**

```js
const tray = await print(photo);
job.prints.push({ photo, tray });
```

Jo ginti `await` se pehle badhti hai wo us photo ko bhi gin leti hai jo abhi machine me hai.

**2. Sirf percent nahi, numbers bhi do.** `printed` aur `total` sach batate hain: "3 me se 2". Akela percent ye chhupa leta hai ki pichhle ghante me 1 print nikla ya 100.

**3. Neeche round karo.** 200 me se 199 yaani 99.5. `Math.round` use 100 bana deta hai, aur school ka driver jaldi nikal padta hai. `Math.floor` ke saath 100 tabhi aata hai jab wo sach ho.

**4. Result ka apna address hai.** Screen har kuch second me haal poochhti hai aur use thode se bytes milne chahiye. Trays ki list ek hi baar mangwayi jaati hai. Kaam khatam hone se pehle uska jawab `409` hai: address sahi hai, waqt sahi nahi. `200` ke saath aadhi list poori lagti.

## Aam galtiyan

- Trays ko photo ke naam se object me rakhna: do baar order hui photo ka ek print kho jaata hai.
- Jo result taiyaar nahi uske liye `404`. School ka program tab maan leta hai ki job kho gaya.

## Customer se kya kahein

"Aapka office number khud dekh sakta hai; har das second me bhi poochh sakte ho. Jab `done` likha aaye, trays ki list ek click par hai."

## Poora solution

[[code-tabs]]
