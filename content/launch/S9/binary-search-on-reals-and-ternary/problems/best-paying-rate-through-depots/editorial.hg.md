## Samasya

**Depot 1 se depot n tak `hop` se bade gap ke bina aise halts chuno ki total pay aur total minutes ka ratio sabse bada ho.**

```text
Input   Output
3 2     2.000000000
4 1 4
2 5 2
```

Halts 1 aur 3 se 8 / 4 = 2 milta hai. Depot 2 jodne par 9 / 9 = 1, jo kharab hai.

## Samasya samjho

- Ratio dono totals ka hai, alag alag ratios ka average nahi.
- Depot 1 aur n hamesha halts hain.
- `hop` batata hai ki agla halt kitni door ho sakta hai.

> **Note:** Halts ka set print nahi karna.

## Hal tak pahuncho

### Example 1: teen depots par ek rate ka test

Depots ka pay 6, 1, 6 aur minutes 2, 4, 2, hop 2. r = 2 test karo: values 2, -7, 2. 1 se 3 ka best run depot 2 chhod kar 4 deta hai, to 2 mil sakta hai. r = 3 par values 0, -11, 0, sum 0, to 3 bhi milta hai. 3 se upar sum negative hai.

**Kyun ye example?** Isse dikhta hai ki ek test ratio ko seedhe sum me badal deta hai.

### Brute force

Halts ka har set try karo. Wo 2^(n−2) sets hain, lagbhag 25 depots ke baad bekaar.

### Optimal

Run ka rate kam se kam r tabhi hai jab halts par `pay − r · minutes` ka sum 0 ya zyada ho. To fixed r par sabse bada sum chahiye. `total[i]` depot i par khatam hone wale run ka best sum hai. Wo apni value plus pichhli hop jagahon ka sabse bada `total[j]` hai. Deque wo maximum har baar O(1) me rakhta hai. Jawab r me monotone hai, to 50 baar bisect karo.

## Code likho

Input padho, `bestRate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-paying-rate-through-depot-run]]

Time complexity O(n · 50) hai aur extra space O(n) hai.

Aam galti: har depot ke liye sirf best ratio rakhna, ya best agla depot chunna. Abhi kharab dikhne wala ratio aage jeet sakta hai.

**Ratio maximise karna ho to ratio guess karo aur sum check karo.**
