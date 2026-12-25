## Samasya

**Checks ka aisa order chuno ki panels ka weighted khula time sabse kam ho.**

```text
Input     Output
3 3       26
2 1 2
5 2 1 3
1 1 1
2 1 1
```

Order 1, 3, 2 me shared panel sirf checks 1 aur 3 ke dauraan, 4 minute khula rehta hai, aur check 2 uske band hone ke baad aata hai.

## Samasya samjho

- Panel apne pehle check ke shuru se aakhri check ke ant tak khula rehta hai.
- Cost minute-minute judti hai, isliye check-check karke gini ja sakti hai.
- Kai panels ko ek hi checks ka set chahiye ho sakta hai.

> **Note:** Check j ke dauraan kaun se panels khule hain ye sirf is par tika hai ki pehle kaun se checks ho chuke, unke order par nahi.

## Hal tak pahuncho

### Example 1: do checks aur ek alag teesra

Har check 1 minute ka lo, weight 9 ka panel checks 1 aur 3 ke liye, aur weight 1 ka check 2 ke liye. Order 1, 2, 3 ka nuksaan 9·3 + 1 = 28. Order 1, 3, 2 ka 9·2 + 1 = 19.

**Kyun ye example?** Isse dikhta hai ki order ka asar sirf beech me khuli cheezon se aata hai.

### Brute force

Saare orders try karo. 18 checks me ye karib 6 · 10^15 orders hain.

### Optimal

dp[S] ko sabse kam cost maano jab set S sabse pehle ho chuka ho. S ke baad check j jodne par panel band tabhi hai jab uske saare checks S me hon ya saare S aur j ke bahar. inside[X] = un panels ka total weight jinke checks X ke andar hain, to khula weight total - inside[S] - inside[all - S - j] hai. Sum over subsets inside ko O(2^n n) me banata hai.

## Code likho

Input padho, `openCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hangar-access-panels-stay-open-run]]

Time complexity O(2^n · n + m · n) hai aur extra space O(2^n) hai.

Aam galti: sirf un panels ka paisa lagana jo check j ko chahiye. Panel un checks me bhi khula rehta hai jinhe wo nahi chahiye.

**Step ki keemat sirf ho chuke set par tiki ho to sets par DP lagao.**
