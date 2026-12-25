## Samasya

**Jab lock ke andar ka kaam exception phenk sakta hai, aur ek locked method doosre ko call karta hai, to lock ko safe kaise rakhein?**

```text
Input      Output
10 3       1@1
S 4        2@2 3@2
B 2 3 10   4@1 5@1
S 2 + 1
```

Bag mein har stamp do holds ke saath hota hai: ek `sendBag` ka aur ek `send` ka. Rival lock ka intezaar karta hai aur request ke baad stamp karta hai.

## Samasya samjho

- `t@h` ticket aur us waqt ke holds ki ginti batata hai.
- Jam ke baad ticket aur lock dono pehle jaise rehne chahiye.
- Jab tak is thread ke paas ek bhi hold hai, rival parcel andar nahi aa sakta.

> **Note:** har `lock()` ke saath ek `unlock()` hota hai.

## Hal tak pahuncho

### Example 1: bag ke beech mein jam

Limit 3 aur weights 2 aur 7 ka bag. `sendBag` lock leta hai (1 hold), `send(2)` lock leta hai (2 holds), ticket 1 chhaapta hai aur unlock karta hai (1 hold). `send(7)` lock leta hai, machine atakti hai, `send` ka `finally` unlock karta hai, phir `sendBag` ka `finally` unlock karta hai. Lock free hai aur agla ticket 2 hai.

**Kyun ye example?** exception upar jaate hue do `finally` blocks do holds wapas karte hain.

### Brute force

Exception catch karke haath se unlock karna tabhi chalta hai jab har raasta cover ho. Naya exception type ya jaldi wala `return` bach nikalta hai aur lock pakda reh jaata hai, phir baaki har window hamesha rukti hai.

### Optimal

`lock.lock()` ko `try` se theek pehle likho aur `lock.unlock()` uske `finally` mein. Ticket tabhi badhao jab `stamp` return ho jaaye. `sendBag` mein poore loop ke bahar lock lo. Lock reentrant hai, isliye `send` wala andar ka `lock()` turant mil jaata hai aur hold count badhta hai. Lock tabhi free hota hai jab count zero ho jaaye.

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total parcels) hai aur extra space O(1) hai.

Aam galti: sirf normal raaste par unlock karna, ya `sendBag` ko apna lock na dena kyunki `send` pehle se lock karta hai. Tab rival bag ke do parcels ke beech ghus jaata hai.

**Lock, try, finally unlock; har lock ke liye ek unlock.**
