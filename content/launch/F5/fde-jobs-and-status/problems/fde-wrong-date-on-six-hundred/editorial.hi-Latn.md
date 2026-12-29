## Idea

Cancel **worker se ek guzaarish** hai, route ka kaam nahi. Route loop ko rok nahi sakta; wo sirf ek baat chhod sakta hai jise loop apni agli surakshit jagah par padhe. Us baat aur ant ke beech kuch samay hai, aur us samay ka apna naam chahiye: `stopping`. Jo turant `cancelled` likh de wo customer ko prints ki aisi ginti batata hai jo ek second baad galat hai.

## Ek-ek kadam

**1. State kiska hai?** Job jab tak ruka hai uspar koi kaam nahi kar raha, aur route use khatam kar sakta hai. `working` se aage wo loop ka hai. Route sirf `working` ko `stopping` karta hai.

**2. Do prints ke beech us baat ko dekho.** `await print(photo)` ke baad print nikal chuka aur gina jaa chuka; agla shuru nahi hua:

```js
if (job.state === "stopping") break;
```

**3. Aakhri state sachchai tay kare.** Kya sab chhap gaya? Tab `done`, chahe kisi ne aakhri print ke dauraan Stop dabaya ho: customer ke paas poora order hai aur wo uske paise deta hai. Warna `cancelled`.

**4. `break`, `return` nahi.** `return` `work()` se nikal jaata hai aur `busy` `true` hi reh jaata hai. Galat job ruka, aur saath me lab bhi: baad ka koi job kabhi shuru nahi hota.

**5. Do baar dabana aam baat hai.** Ghabraya hua insaan teen baar dabata hai. Doosri baar bhi wahi jawab milta hai, error nahi.

## Aam galtiyan

- Route me `cancelled` likhna jabki loop ant me uske upar `done` likh deta hai: subah bill 600 ka hota hai.
- Waiting job ko list se nikaal dena. Tab uska address `404` kehta hai, aur kisi ko pata nahi ki wo cancel hua tha.

## Customer se kya kahein

"Aap order kabhi bhi rok sakte hain. Zyada se zyada ek print aur nikalta hai, aur job dikhata hai ki kitne ke paise dene hain."

## Poora solution

[[code-tabs]]
