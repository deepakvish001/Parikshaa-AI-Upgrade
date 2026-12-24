## Samasya

**Toote step par pair rakhe bina step n tak chadhne ke tareeke gino.**

```text
Input   Output
6 1     8
3
```

Step 3 toota hai, to uska cell 0 hai. Step 1 se 6 ke cells 1, 2, 0, 3, 5 aur 8 hain.

## Samasya samjho

- Ek move 1, 2 ya 3 step upar jaata hai.
- Toote step ke upar se kood sakte ho, par us par ruk nahi sakte.
- Jawab 0 bhi ho sakta hai.

> **Note:** Toota step formula me koi special case nahi hai. Wo bas ek cell hai jo zero rehta hai.

## Hal tak pahuncho

### Example 1: paanch step, step 2 toota

Zameen ka 1 tareeka hai. Step 1 ko 1. Step 2 toota hai, to 0. Step 3 ko 0 + 1 + 1 = 2. Step 4 ko 2 + 0 + 1 = 3. Step 5 ko 3 + 2 + 0 = 5.

**Kyun ye example?** Zero aage ke jod me apne aap chala jaata hai, alag se kuch nahi karna padta.

### Brute force

Har step se teeno jump try karo aur stage tak pahunchne wale raaste gino. Raaston ki ginti bahut tez badhti hai, to 100000 steps bahut door ki baat hai.

### Optimal

Step i par aakhri move step i - 1, i - 2 ya i - 3 se aaya. Raaston ke ye group alag hain, to unki ginti jodo. Zameen ko 1 rakho. Toote steps par 0 rakho. Neeche se upar bharo aur har step par modulo lo.

## Code likho

Input padho, `stageWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-stage-broken-steps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: toote step ko neeche wale step ki value dena. Tab us par rukne wale raaste bhi gine jaate hain.

**Ginti wali table me rukawat bas ek zero hai.**
