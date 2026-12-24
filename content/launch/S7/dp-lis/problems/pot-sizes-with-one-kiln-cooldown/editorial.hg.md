## Samasya

**Line ke kram me zyada se zyada matke pakao, sizes badhte hue aur ek restart allowed.**

```text
Input         Output
6             5
4 6 7 2 3 1
```

Akeli badhti chain me sirf 3 matke hain (4, 6, 7). Teesre matke ke baad cut karne se chain 2, 3 judti hai, total 5.

## Samasya samjho

- Matke apna line ka kram rakhte hain.
- Sizes strictly badhte hain, us ek cool-down ko chhodkar.
- Cool-down use karna zaroori nahi.

> **Note:** Do ya zyada matke hon to jawab kam se kam 2 hai.

## Hal tak pahuncho

### Example 1: cut se poori line bach jaati hai

Sizes 3, 8, 9, 4, 5, 6 lo. 9 ke baad cut karo: left 3, 8, 9 aur right 4, 5, 6 se 6 matke. Har matka pak gaya, jabki akeli chain me sirf 4 hain.

**Kyun ye example?** Best akeli chain 3, 4, 5, 6 do matke chhodti hai jinhe restart bacha leta hai.

### Brute force

Matkon ka har set try karke gino ki size kitni baar nahi badha. Har matke par ye dugna hota hai.

### Optimal

Restart line ko baant deta hai. Uske left me prefix ki sabse lambi badhti chain chahiye, right me suffix ki. Sabse chhote ends wali list se ek pass me saare prefixes milte hain. Negate kiye sizes par peeche se pass saare suffixes deta hai. Har cut par dono jodo.

## Code likho

Input padho, `mostPots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pot-sizes-with-one-kiln-cooldo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pehle sabse lambi chain lena aur phir bache hue me se. Best split me dono me se koi nahi bhi ho sakti.

**Jab niyam ek baar toot sakta ho, to tootne ki har jagah try karo.**
