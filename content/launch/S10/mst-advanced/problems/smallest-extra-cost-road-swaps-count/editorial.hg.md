## Samasya

**Ek sadak ke swap ka sabse chhota positive rise aur use paane wale swaps ki ginti batao.**

```text
Input   Output
4 7     1 3
1 2 4
2 3 6
3 4 6
1 4 6
1 3 6
2 4 7
1 2 5
```

Price 7 wali sadak 2-4 price 6 ki do alag plan sadkon ke saath rise 1 deti hai. Price 5 wali doosri 1-2 sadak ek baar rise 1 deti hai. Baaki do bahar ki sadkein kam se kam rise 2 deti hain, to jawab 1 3 hai.

## Samasya samjho

- Swap tabhi sahi hai jab hatne wali sadak jodi gayi sadak ke plan path par ho.
- Path ki koi sadak nayi sadak se mehngi nahi, kyunki plan sabse sasta hai.
- Rise 0 matlab ek aur sabse sasta plan; use chhodo.

> **Note:** Ek bahar ki sadak kai swaps gin sakti hai.

## Hal tak pahuncho

### Example 1: top par tie wala path

Plan path ke price 2, 9, 2 aur siron ke beech price 9 ki bahar ki sadak lo. 9 hatane par rise 0 hai, jo nahi gina jaata. Price 2 wali har sadak rise 7 deti hai. Jawab 7, do swaps.

**Kyun ye example?** Yahan sabse mehngi sadak bekaar hai, to doosra alag price chahiye.

### Brute force

Har bahar aur plan sadak ka pair try karke connectivity check karo. 15000 gaon ke liye bahut slow.

### Optimal

Price `p` ki bahar ki sadak ke liye best hatne wali sadak path ki `p` se neeche wali sabse mehngi hai. Path ki saari sadkein `p` tak hain, to wo ya sabse bada price hai, ya sabse bada `p` ke barabar ho to doosra alag bada price. Plan tree ko root karo aur binary lifting me har jump par dono prices ginti ke saath rakho. Do tukde jodte waqt barabar prices ki ginti judti hai. Saari bahar ki sadkon par best rise lo aur us tak pahunchne wali gintiyan jodo.

## Code likho

Input padho, `cheapestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-extra-cost-road-swaps-run]]

Time complexity O((n + m) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf maximum rakhna, ya do tukdon ke barabar maximum ki ginti na jodna.

**Strict sudhaar ke liye strict second maximum chahiye.**
