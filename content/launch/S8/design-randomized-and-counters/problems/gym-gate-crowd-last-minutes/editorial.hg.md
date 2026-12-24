## Samasya

**Ek gate banao jo bataye ki pichhle `window` seconds me kitne log aaye.**

```text
Input    Output
10 6     5
E 1 3    2
E 4 2    5
R 10
R 11
E 14 5
R 14
```

Window 10 hai. Second 1 aur 4 ke groups se second 10 par 5 banta hai. Second 11 par pehla group bahar hai, to 2. Second 14 par sirf 5 wala group andar hai.

## Samasya samjho

- Group tabhi gina jaata hai jab `t - window < s ≤ t`.
- Times ghatte nahi, to purana group kabhi wapas nahi aata.
- Sum 5·10^10 tak ja sakta hai, jo 32 bits me nahi aata.

> **Note:** Sirf `recent` kuch print karta hai. `enter` bas record karta hai.

## Hal tak pahuncho

### Example 1: 4 seconds ki window

Second 1 par 2 log aur second 3 par 6 log aate hain. Second 4 par jawab 8 hai. Second 5 par second 1 wala group theek 4 seconds purana hai, to wo hat jaata hai aur jawab 6. Second 7 par jawab 0.

**Kyun ye example?** Isme ek group theek kinare par hatta hai aur phir gate khaali hota hai.

### Brute force

Saare groups rakho aur har sawaal par window wale groups jodo. 25000 groups aur 25000 sawaal me ye karib 600 million checks hai.

### Optimal

Jo group pehle aaya, wahi sabse pehle purana hota hai. Isliye groups ko queue me rakho aur unka total bhi. Group aaye to push karo aur jodo. Sawaal aaye to front dekho: jab tak wo purana hai, nikalo aur ghatao. Jo bacha wahi jawab hai. Har group ek baar push aur ek baar pop hota hai, to saare calls milakar O(q) lagta hai.

## Code likho

Ek `GymGate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gym-gate-crowd-last-minutes-run]]

Time complexity O(1) amortised per call hai aur extra space O(q) hai.

Aam galti: total ko 32-bit integer me rakhna, ya `<=` ki jagah `<` lagana jisse kinare wala group reh jaata hai.

**Jab time sirf aage badhta hai to sabse purana pehle jaata hai: queue aur running sum kaafi hai.**
