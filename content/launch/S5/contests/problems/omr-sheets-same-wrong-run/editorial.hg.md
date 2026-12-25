## Samasya

**Shared galat jawabon ka sabse zyada matches wala run dhoondho, aur wo kahan shuru aur khatam hota hai.**

```text
Input      Output
8          3 2 5
ABCDABCD
ACA-DBAA
ACABDCAA
```

Sawaal 2, 3 aur 5 match hain aur sawaal 4 skip hota hai, to pehle run me 3 hain. Sawaal 6 use todta hai. Sawaal 7 aur 8 ka run 2 ka hai.

## Samasya samjho

- Kisi bhi sheet par blank matlab sawaal gina hi nahi jaata.
- Dono sahi hon to run khatam, bilkul do alag options ki tarah.
- Start aur end match wale sawaal hote hain, skip wale kabhi nahi.

> **Note:** Sawaal teen tarah ke hain aur har tarah run ke saath ek kaam karti hai. Teeno case isi kram me likho.

## Hal tak pahuncho

### Example 1: shuru me hi ek skip wala sawaal

Key AAAA lo aur dono sheets -BBA. Sawaal 1 skip hota hai. Sawaal 2 match hai, to run 2 se 1 ke saath shuru hota hai. Sawaal 3 use 2 banata hai. Sawaal 4 dono ka sahi hai aur run todta hai. Jawab 2 2 3.

**Kyun ye example?** Run sawaal 1 se shuru nahi hota, jabki wahan kisi run ko kisi ne toda nahi tha.

### Brute force

Har sawaal se right me tab tak chalo jab tak run khatam na ho aur matches gino. 200000 sawaalon par ye 20 billion steps tak le sakta hai.

### Optimal

Chalu run ke matches ki ginti aur uska pehla match wala sawaal rakho. Blank ko skip karo. Match par, count 0 tha to pehla sawaal set karo, 1 jodo, aur run strictly bada ho to best me copy karo. Baaki har case me count 0 karo.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:omr-sheets-same-wrong-run-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: run tootte waqt hi start set kar dena, jisse skip wala sawaal pehla match bata diya jaata hai.

**Tay karo ki har tarah ki position kya karti hai, phir ek pass kaafi hai.**
