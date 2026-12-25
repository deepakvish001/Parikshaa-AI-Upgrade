## Samasya

**Sabse chhota budget batao jisme kam se kam k spots reachable hon, jab har trip ka sabse bada toll free hai.**

```text
Input   Output
6 5     4
1 10
2 4
1 6
4 2
3 3
```

Kharche 0, 0, 4, 0, 2 aur 7 hain. Paanchva sabse chhota 4 hai, to budget 4 se paanch spots milte hain.

## Samasya samjho

- Pass har trip par dobara milta hai, aur har trip apni road chunti hai.
- Raaste ka sirf sum aur sabse bada toll matter karta hai.
- Kitchen bhi spots me gina jaata hai.

> **Note:** Parent child se pehle aata hai, to ek seedha loop values bhar deta hai.

## Hal tak pahuncho

### Example 1: shuru ke paas ek bada toll

Ek line lo jiske tolls 9, 2 aur 5 hain. Trips ka kharcha 0, phir 11 - 9 = 2, phir 16 - 9 = 7 hai. Kitchen ke saath kharche 0, 0, 2, 7 hain. k = 3 ke liye budget 2 hai.

**Kyun ye example?** Jab tak bada toll na aaye, aage ke spots me free road wahi rehti hai.

### Brute force

Har spot se wapas chalkar tolls jama karo. 40000 spots ki lambi road par ye 800 million steps hain.

### Optimal

Path sum parent ka sum plus naya toll hai. Path maximum parent ke maximum aur naye toll me se bada hai. Kharcha inka farak hai. Ek pass ke baad "kam se kam k spots" bas k-va sabse chhota kharcha hai, to sort karke le lo.

## Code likho

Input padho, `smallestBudget` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-one-free-toll-budget-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aakhri road ko free karna, ya sochna ki pass ek hi road sabke liye free karta hai.

**Zaroori do numbers tree me neeche le jao, phir sort karo.**
