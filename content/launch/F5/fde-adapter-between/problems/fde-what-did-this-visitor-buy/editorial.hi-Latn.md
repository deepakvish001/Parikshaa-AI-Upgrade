## Idea

"Kuch nahi mila" aur "dekh hi nahi paaye" code me ek jaise lagte hain: dono khaali list par khatam hote hain. Clerk ke liye ye ulte hain. Isliye har system ko **teen** states do, known, never seen aur failed, aur jawab tay karne se pehle inhe do mat banao.

## Ek-ek kadam

**1. Ek function jo state lautata hai.** Wo kabhi throw nahi karta, isliye `Promise.all` dono taraf ka ek saath intezaar kar sakta hai, aur ek kharaab taraf doosri ko nahi chhupaati:

```js
if (answer.status === 404) return { state: "never seen", rows: [] };
```

`404` ko baaki sab "`200` nahi" walon se pehle padha jaata hai, kyunki wo jawab hai, failure nahi.

**2. Faisla jodi par.** Nau combinations bahut lagte hain, par teen sawaal kaafi hain. Ek taraf known hai? To page hai. Nahi, to kya koi failed hai? To hum keh nahi sakte. Wo bhi nahi, to dono ne use kabhi nahi dekha, aur `404` sach hai.

Mushkil wala hai "never seen" ke saath "failed": booking Mr Solanki ko nahi jaanta, billing down hai. `404` billing ke baare me aisi baat kehta jo kisi ne dekhi hi nahi.

**3. Total bhi ek daava hai.** Padhne wala `48000` dekhta hai aur maan leta hai. `null` ko galat nahi padha ja sakta, aur `missing` batata hai ki wo kyun hai.

**4. Pal se sort karo, letters se nahi.** `18:05+05:30` UTC me 12:35 hai, isliye `13:40Z` se pehle aata hai. Text ki tarah `13:40` pehle aata. `Date.parse` dono form samajhta hai.

## Aam galtiyan

- `catch { return []; }`: Sunday wali gadbad, ek line me.
- `if (tickets.status === 404) return 404`, billing ko dekhne se pehle hi. Kuch visitors sirf chai peete hain.
- Throw kar sakne wali calls par `Promise.all`: page utna hi kamzor jitna kamzor system.

## Customer se kya kahoge

"Koi taraf missing ho to page batata hai kaun si. Tab clerk number likh leta hai aur wapas phone karta hai, guest se ye nahi kehta ki aapne kuch kharida hi nahi."

## Poora solution

[[code-tabs]]
