## Samasya

**Sabse bada x batao jiske liye line kaafi fleets me kate aur har fleet ki kam se kam aadhi boats x ya usse zyada ki hon.**

```text
Input         Output
6 2 2         7
7 3 2 8 9 1
```

Do fleets 7 3 aur 2 8 9 1 dono 7 nibhati hain, jabki koi cutting 8 nahi nibhati.

## Samasya samjho

- Fleet padosi boats ka block hai jisme kam se kam L boats hain.
- Kam se kam k fleets ka matlab zyada bhi chalega.
- Odd fleet me aadha upar round hota hai, kyunki 2 guna strong ko length tak pahunchna hai.

> **Note:** Agar k guna L, n se bada hai to jawab -1 hai; warna sabse chhoti power hamesha chalta hua vaada hai.

## Hal tak pahuncho

### Example 1: ek cut jise rukna padta hai

x fix karke strong, weak, weak, strong, strong lo aur L = 2. Prefix sums 0, 1, 0, -1, 0, 1 hain. Jagah 2 ke baad cut ka sum 0 hai, jo theek hai. Wahan se aakhri teen boats 1 jodti hain, to do fleets ban jaati hain.

**Kyun ye example?** Pehli fleet dono weak boats tabhi le jab baaki unki bharpai kar saken.

### Brute force

Har mumkin x ke liye fleet ke har start aur end par DP chalao. Saari values milake ye n me cubic hai.

### Optimal

Bada x sirf strong boats ko weak banata hai, to sorted powers par binary search karo. Ek x ke liye j+1 se i tak ki fleet theek hai jab P[i] kam se kam P[j] ho. To dp[i] ek plus sabse accha dp[j] hai jahan j zyada se zyada i-L ho aur P[j], P[i] se upar na ho. dp[i-L] ko Fenwick tree me position P[i-L] par daalo, phir P[i] tak ka maximum poochho. Vaada x chalta hai jab dp[n], k tak pahunche.

## Code likho

Input padho, `bestPromise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fleets-that-can-all-promise-run]]

Time complexity O(n log n log n) hai aur extra space O(n) hai.

Aam galti: pehli mumkin jagah par greedy cut karna, jisse aakhri hissa bahut weak bach sakta hai.

**Median wali shart plus aur minus ek ke baad prefix sums ka order ban jaati hai.**
