## Samasya

**Lambe naam banaye bina do counters ko unka apna `serve` aur `total` kaise doge?**

```text
Input   Output
3       160
N 5     75
S 2     45
L 1     205 75
```

North order mein 5 plates hain aur paisa 4 ka lagta hai, yaani 160. South order 60 aur tray ke 15 deta hai. Late plate 45 ki hai, to north ne 205 jama kiye aur south ne 75.

## Samasya samjho

- Letter bas ye tay karta hai ki program kaunsa namespace call karega.
- Late khidki ka apna daam hai par apna paisa dabba nahi.
- 0 plates ka order har counter par free hai.

> **Note:** tray ka charge har order par ek baar lagta hai, har plate par nahi.

## Hal tak pahuncho

### Example 1: do khidkiyan, ek dabba

Pehle `north::serve(8)` lo aur phir `north::night::serve(2)`. Aath plates mein do chauthi plates hain, to chhe ka paisa lagta hai: 240, aur `north::total` 240 ho jaata hai. Late khidki 2 guna 45 yaani 90 ka bill banati hai. `night` ke andar `total` nahi hai, to C++ ek namespace bahar dekhta hai, `north::total` pata hai aur use 330 kar deta hai.

**Kyun ye example?** doosri call ne wo variable badla jo uske apne namespace ke bahar likha tha.

### Brute force

Functions ke naam `northServe`, `southServe` aur `lateServe` rakh sakte ho, saath mein `northTotal` aur `southTotal`. Speed wahi hai, har order par ek step, par bade program mein jaldi hi do log ek hi naam chun lete hain.

### Optimal

Namespace naamon ka ek dabba hai. `total` aur `serve` ko `north` mein likho aur `south` mein phir se; wo kabhi nahi takraate, aur call karne wala `::` se batata hai kaunsa chahiye. `north` ke andar likha namespace `north` ke naam seedhe use kar sakta hai. Har order mein tay steps lagte hain, to poora run O(q) hai.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `night` ke andar doosra `total` declare karna. Wo `north::total` ko chhupa deta hai, program compile ho jaata hai, aur ant mein late ka paisa gayab hota hai.

**Namespace naam ko ek pata deta hai, aur andar wala namespace naam na mile to bahar dekhta hai.**
