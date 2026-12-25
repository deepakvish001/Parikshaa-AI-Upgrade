## Samasya

**Har order ke liye ek tab ka wo card batao jiske paas nikla hua ticket hai.**

```text
Input       Output
5 4         3
3 0 5 2 4   5
1 5 17      -1
4 5 10      3
2 2 9
1 3 7
```

Running totals 0, 3, 3, 8, 10, 14 hain. Pehla order 17 % 14 = 3 nikalta hai, aur 3 se bada pehla total card 3 ka hai.

## Samasya samjho

- `w_i` tickets wala card lagataar `w_i` numbers leta hai, aur 0 tickets wala ek bhi nahi.
- `d` bada hai, to sirf `d % S` use hota hai.
- `S = 0` wale tab ka jawab -1 hai, aur usse divide nahi karna.

> **Note:** 30000 cards ka total 3·10^13 tak ja sakta hai, jo 32 bit me nahi aata.

## Hal tak pahuncho

### Example 1: beech me ek zero card

Weights 2, 0, 3 lo aur tab 1..3 me d = 7. 5 tickets hain aur t = 2. Totals 0, 2, 2, 5 hain. 2 se strictly bada pehla total card 3 par hai, to card 3 jeetta hai, aur card 2 chhoot jaata hai.

**Kyun ye example?** Ticket theek do cards ki seema par girta hai, aur unke beech ek khaali card hai.

### Brute force

Har order ke liye tab jodo aur card dar card chalo. 30000 cards aur 30000 orders par ye lagbhag ek billion steps hain.

### Optimal

Running totals ek baar banao. Order ke liye `S = P[r] - P[l-1]`, aur ticket saare tickets ki lambi line par `P[l-1] + d % S` par hai. Totals kabhi ghat-te nahi, to `l` aur `r` ke beech binary search se us position se strictly bada pehla total dhoondo.

## Code likho

Input padho, `pickCards` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reward-card-from-open-tab-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: search me `>=` lagana, jisse card ka pehla ticket pichhle card ko mil jaata hai.

**Weighted pick matlab running totals me search.**
