## Samasya

**Kam pad rahe minutes sabse saste me kharido taaki har order deadline me aa jaaye.**

```text
Input      Output
4 2 3      8
4 4 4 5
3 1 5 2
5 4 9 1
2 1 10 7
```

Pehli deadline waise hi theek hai. Baad ki har deadline thodi paar hoti hai, aur har minute sabse saste source se aata hai: jagah wala order, ya agla early minute.

## Samasya samjho

- Ek order par bacha minute baad ke har finish ko ek minute pehle kar deta hai.
- Deadlines kaam ke kram me check hoti hain, aur badhti deadline ka kram best hai.
- Early minute saare finishes ek saath pehle karta hai; poori madad kam pade to `-1`.

> **Note:** Order ka faisla baad me badal sakta hai, isliye minute tabhi kharido jab deadline majboor kare.

## Hal tak pahuncho

### Example 1: sasta pehla order

Orders (4, 1, deadline 4, daam 1) aur (3, 3, deadline 5, daam 9) lo. Total 7 hai, to 2 minute chahiye. Pehla order unhe 2 rupaye me deta hai.

**Kyun ye example?** Late hone wala order chhota ho hi nahi sakta. Madad pehle wale se aani padti hai.

### Brute force

Har order ke bachaye minutes ki har ginti try karo aur deadlines check karo. Choices 10^5 terms ka product hain.

### Optimal

Deadline se sort karo aur chalta total rakho. Har order ko uske daam aur jagah `a - b` ke saath min-heap me daalo. Total deadline se upar ho to sabse sasti entry ko `(used + 1) · e` se compare karo. Early sasta ho to `min(E - used, zyada, top // e - used)` early minutes lo aur series ka jod do. Warna order par `min(jagah, zyada)` minute bachao. Koi source na bache to `-1`.

## Code likho

Input padho, `minPayment` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-wedding-orders-pay-to-h-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: early minutes ek ek karke kharidna, ya shop tabhi jaldi kholna jab koi order chhota na ho sake.

**Jaldi koi faisla mat karo: saare options heap me rakho aur deadline maange to sabse sasta kharido.**
