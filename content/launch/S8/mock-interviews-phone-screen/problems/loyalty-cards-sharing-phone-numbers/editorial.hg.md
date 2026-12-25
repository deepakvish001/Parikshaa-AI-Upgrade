## Samasya

**Phone numbers share karne wale cards ko, chain ke saath, group karo aur groups ki ginti aur sabse bada group batao.**

```text
Input   Output
4       2 3
11 12
13 14
14 12
15 15
```

Card 1 aur 2 me kuch common nahi. Card 3 par dono ka ek-ek number hai, to wo unhe 3 cards ke ek group me jod deta hai. Card 4 akela rehta hai.

## Samasya samjho

- Koi ek number bhi match ho to cards jud jaate hain.
- Judna chain me aage failta hai.
- Group ka size uske cards ki ginti hai, phone ids ki nahi.

> **Note:** Do barabar ids wala card kuch naya nahi jodta, par card gina jaata hai.

## Hal tak pahuncho

### Example 1: der se aaya card jo do groups milaata hai

Cards (1,2), (3,4), (4,1) lo. Do cards ke baad do groups hain. Teesre par 4 aur 1 hain, dono group se ek-ek, to group ek ho jaata hai. Jawab 1 customer, 3 cards.

**Kyun ye example?** Jo tareeka sirf naye cards ko purane group me daalta hai wo yahan fail hota hai.

### Brute force

Har card ko har pehle card se milaao aur match par poore group ka naam badlo. 50000 cards par karib 1 billion comparisons.

### Optimal

Phone ids ko points aur har card ko uske do points ke beech ki line socho. Customers connected tukde hain. Union-find unhe rakhta hai: har id ek leader ki taraf point karti hai, aur do groups jodne ka matlab ek leader ko doosre ki taraf point karna hai. Upar chalte waqt raasta chhota karo. Saare joins ke baad har card ki pehli id ka leader nikaalo aur har leader ke cards gino.

## Code likho

Input padho, `countCustomers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loyalty-cards-sharing-phone-nu-run]]

Time complexity O((n + P) α), P is the largest phone id hai aur extra space O(P) hai.

Aam galti: pehle se bane do groups ko kabhi na milaana. Koi card unhe baad me jod sakta hai.

**Jab rishta chain se failta ho, union-find lagao.**
