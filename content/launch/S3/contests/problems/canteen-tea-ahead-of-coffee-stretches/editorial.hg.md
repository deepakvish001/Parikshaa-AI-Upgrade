## Samasya

**Wo stretches gino jisme chai coffee se kam se kam k aage ho.**

```text
Input   Output
5 1     9
TCTTC
```

TCTTC me balance 0, 1, 0, 1, 2, 1 jaata hai, aur nau pairs pehle point se doosre tak 1 ya zyada chadhte hain.

## Samasya samjho

- Stretch uske pehle aur aakhri order se tay hoti hai.
- `S` kuch nahi badalta par alag stretches banata hai.
- `k = 0` matlab chai coffee se kam nahi.

> **Note:** Stretch ki lead uske baad ke balance minus uske pehle ke balance ke barabar hai.

## Hal tak pahuncho

### Example 1: girna aur chadhna

CTT lo aur k = 1. Balances 0, -1, 0, 1 hain. Order 1 ke baad -2 ya neeche kuch nahi. Order 2 ke baad -1 wala balance usse 1 neeche hai, to 1 stretch. Order 3 ke baad pehle ke teeno balances 0, -1, 0 zyada se zyada 0 hain, to 3 stretches. Total 4.

**Kyun ye example?** Pehli coffee balance girati hai, aur baad ki chai us neeche point se ginti hain.

### Brute force

Har start se stretch badhao. 200000 orders par ye karib 20 billion steps hain.

### Optimal

`p`, ab tak chai minus coffee, rakho aur har value kitni baar aayi ye gino. Saath me `low` rakho, yaani `p - k` ya kam wali pehle ki values ki ginti. `p` 1 badhe to line upar jaati hai aur ek nayi value `low` me aati hai. `p` gire to ek value nikalti hai. `low` ko jawab me jodo, phir nayi `p` store karo; `k = 0` ho to wo value khud line par hai, to `low` 1 badhta hai.

## Code likho

Input padho, `teaStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-tea-ahead-of-coffee-st-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: two pointers lagana. Stretch badhne par lead gir sakti hai, isliye window kaam nahi karti.

**Jab value ek-ek step hilti hai, to hilti line ke neeche ki ginti O(1) me rehti hai.**
