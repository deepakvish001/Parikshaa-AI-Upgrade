## Samasya

**Sabse saste ledges chuno taaki chadhai par K chambers ke har run me ek ledge ho.**

```text
Input         Output
6 3           6
4 7 3 5 3 5
1 2 3 2 5
```

Chambers 3 aur 5 ke ledges 6 rupaye me chaaron runs me aate hain. Akela chamber 2 bhi kaafi hai, par 7 me.

## Samasya samjho

- Sirf seedhe upar jaane wale runs gine jaate hain, do branches wale kabhi nahi.
- Ek chamber ek saath kai branches ke runs me kaam aa sakta hai.

> **Note:** f(v, d), v ke neeche ka sabse kam kharch hai agar v par khatam hone wali khuli chadhai me zyada se zyada d chambers hon. Zyada chhoot se kharch nahi badhta, to d badhne par f girta hai.

## Hal tak pahuncho

### Example 1: ek cap

Maano v par ledge ke bina f, d = 1, 2, 3 ke liye 12, 9, 4 hai. v par ledge 10 deta hai. Tab f 10, 9, 4 ho jaata hai. Antar 3 aur 5 ab 1 aur 5 hain: sirf pehla ghat-ta hai.

**Kyun ye example?** Cap antaron ki list ka sirf aage ka hissa badalta hai.

### Brute force

2^60000 sets hain. Har chamber par K values wala DP, K = 30000 par 1.8 billion steps tak leta hai.

### Optimal

Ledge nahi, to f(v, d) children ke f(child, d - 1) ka sum hai: antar ek jagah khisakte hain aur judte hain. Long path apna array wahin rakhta hai, to khisakna muft hai, aur chhota child sirf apni height jitna kharch leta hai. Ledge ho, to kharch f(child, K - 1) ke sum se `c_v` zyada hai, isliye v par antaron ka sum zyada se zyada `c_v` ho sakta hai. Jo zyada hai use aage se kaato, ya jo kam hai use jagah 0 par jodo. Jo antar jagah K - 1 par pahunchta hai uska kharch pakka hai: use jawab me jodo.

## Code likho

Input padho, `leastLedges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rest-ledges-in-the-deep-cave-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: agla antar ek-ek jagah chal kar dhoondhna. Jo jagah khaali nahi hain unhe link karo.

**Jab DP array khisakta hai, judta hai aur cap hota hai, to uske antar rakho.**
