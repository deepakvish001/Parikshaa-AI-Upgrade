## Samasya

**Ring par theek k alag runs chuno jinka total profit sabse bada ho.**

```text
Input            Output
6 2              15
5 -2 4 -7 -1 6
```

Plot 6 aur 1 padosi hain, to wo 11 wala ek run banate hain. Plot 3 doosra run hai, 4 ka. Plot 2 aur plot 4 unhe alag rakhte hain. Total 15 hai.

## Samasya samjho

- `a[i]` plot `i` se profit me badlav hai, aur ye negative bhi ho sakta hai.
- Run plot `n` se plot `1` par ja sakta hai.
- Kam se kam ek plot khali rehta hai, to poora ring kabhi ek run nahi hota.

> **Note:** Runs ki ginti theek k honi hai. Kabhi kabhi ghaate wala run bhi lena padta hai.

## Hal tak pahuncho

### Example 1: paanch plots ka ring

Profits 3, -9, 2, -9, 4 aur ek run lo. Plot 5 aur 1 ring ke paar milkar 7 dete hain. Seedhi line me sirf 4 milta.

**Kyun ye example?** Isme dono jaal dikhte hain: ring, aur runs ki fixed ginti.

### Brute force

Har plot set try karke runs gino. 50000 plots par ye namumkin hai, aur plot aur run count wali table bhi karib 1.25 billion steps maangti hai.

### Optimal

Theek `k` runs ka best profit `f(k)` maano. Har naya run pichhle se kam fayda deta hai, to `f` concave hai. Har run par fee lagao aur do states (khali, ya run ke andar) se profit minus fees maximize karo. Barabar result me kam runs rakho. Wo sabse chhoti fee binary search se nikaalo jahan runs `k` se zyada na hon, phir `fee * k` jodo. Ring ke liye teen pass: plot 1 khali, plot 1 se shuru run jab plot n khali ho, aur plot n ko plot 1 se jodne wala run.

## Code likho

Input padho, `bestRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-k-runs-round-field-run]]

Time complexity O(n log S), S is the sum of the absolute values hai aur extra space O(1) hai.

Aam galti: pass ke lautaye run count se fee multiply karna. Barabari me kai counts hote hain, to `k` se hi multiply karo.

**Exact count aur concave profit ho, to count par daam lagao.**
