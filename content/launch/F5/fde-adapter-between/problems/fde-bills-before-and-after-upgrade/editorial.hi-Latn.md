## Idea

Ek saath do versions koi haadsa nahi jo agle hafte khatam ho jaaye; jis customer ki bahut branches hon uske yahan yahi normal haal hai. Isliye farak **ek hi jagah** rehna chahiye. Border par har version ka apna chhota reader hota hai. Uske peeche ek hi shape hai, aur na sorting ko na page ko pata hai ki do versions hain.

## Ek-ek kadam

**1. Jawab se poochho, list se nahi.** `{"RTM-1": 1, "BPL-1": 2}` jaisi table agli Tuesday raat tak hi sahi hai. Jo chahiye wo jawab me hi hai, aur wo kabhi purana nahi hota:

```js
if (Array.isArray(answer)) return answer.map((bill) => fromOld(cinema, bill));
if (answer.v === 2) return answer.bills.map((bill) => fromTwo(cinema, bill));
return null;
```

**2. Teesra raasta.** Doosre `if` ki jagah `else` hota to version 3 ko version 2 ki tarah padha jaata. Sirf `paise` ka naam `rupees` ho gaya hota, to bhi owner ko khaali totals dikhte. Unknown apna alag state hai, aur wo cinema ka naam batata hai.

**3. Pehle time, phir sorting.** `28/12/2026 19:40` me time zone nahi hai, isliye reader ko `+05:30` jodna hai; server ki apni ghadi UTC me chalti hai. JavaScript `05/12/2026` ko 12 May padhta hai, isliye text ko khud todo. Jab dono versions `toISOString()` dete hain, to texts compare karna pal compare karna hai, aur saare cinemas ki ek list sort ho sakti hai.

**4. Purane formats ki chhoti aadatein.** Ek piece bina `*1` ke, aage zero wale numbers, text me rupaye. Ye kisi manual me nahi likha hota. Ye ek din ke asli bills padhne se milta hai.

## Aam galtiyan

- Program me paanch jagah `if (version === 2)`, jinme se ek bhool gaye.
- Ek cinema padha na jaaye aur poori chain ka page fail ho jaaye.

## Poora solution

[[code-tabs]]
