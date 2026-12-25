## Samasya

**Commands chalao aur har BUY par khule seller ki sabse sasti listing becho.**

```text
Input      Output
9          3 45
ADD 1 50   2 40
ADD 2 40   1 50
ADD 1 45   -1
PAUSE 2
BUY
RESUME 2
BUY
BUY
BUY
```

Pehle BUY par seller 2 pause hai, to uska 40 wala price kaam nahi aata aur 45 wali listing 3 bikti hai. RESUME ke baad listing 2 wapas aati hai aur 40 me bikti hai.

## Samasya samjho

- Listing number `ADD` commands ke kram se milta hai.
- Price ka badlaav sirf usi listing par lagta hai, aur tabhi jab wo biki na ho.
- Pause ek seller ki saari listings chhupata hai, par kisi ko hatata nahi.

> **Note:** Aam tareeka ye hai ki purani entries heap me chhod do aur top par aane par phenko. Biki listings aur purane price ke liye ye sahi hai, par pause walon ke liye galat.

## Hal tak pahuncho

### Example 1: ek dukaan band hoti hai aur phir khulti hai

Seller 3 ne 9 ki listing jodi aur seller 8 ne 12 ki. Seller 3 pause hota hai, to BUY 12 wali bechta hai. Seller 3 resume hota hai, aur agla BUY 9 wali bechta hai. Jis akeli heap ne pause ke waqt 9 ko phenk diya, wo ab -1 bolegi.

**Kyun ye example?** Ye sabse chhota case hai jahan pause wali entry phenkne se jawab galat hota hai.

### Brute force

Har BUY par saari listings dekho. 50000 listings aur 50000 BUY commands par ye 2.5 billion checks hain. Pause wali entries alag rakh kar wapas push karna bhi utna hi slow hai jab badi dukaan pause ho.

### Optimal

Har seller ko (price, number) ki apni min-heap do. Candidates ki ek common min-heap rakho. Seller me koi bhi badlaav ho to uski heap ka top saaf karo aur, seller khula ho to, wo top common heap me push karo. BUY par common heap se tab tak pop karo jab tak entry bina biki, current price wali, khule seller ki aur abhi bhi us seller ka top na ho. Pause seller ka candidate phenka ja sakta hai, kyunki RESUME use dobara push karta hai. Har command kuch hi entries jodti hai.

## Code likho

Input padho, `runStore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-listing-with-paused-s-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: RESUME par kuch offer na karna, jisse poori dukaan adrishya reh jaati hai.

**Sirf wahi phenko jise dobara bana sakte ho.**
