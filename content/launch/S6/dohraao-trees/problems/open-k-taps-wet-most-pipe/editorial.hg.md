## Samasya

**Zyada se zyada k joints aise chuno ki tank se bhari pipe sabse lambi ho.**

```text
Input       Output
6 2         15
1 1 2 2 3
4 3 6 5 2
```

Joint 4 se 4 + 6 = 10 metre milte hain. Agla sabse bada jod 5 metre hai, joint 6 ya joint 5 se.

## Samasya samjho

- Paani tank se har tap tak ka poora raasta bharta hai.
- Shared pipes ek baar gini jaati hain.
- Saare ends pahunch jaane ke baad extra taps kuch nahi jodte.

> **Note:** Total 32-bit limit paar kar sakta hai.

## Hal tak pahuncho

### Example 1: ek lambi pipe ke neeche fork

Tank se joint 2 tak 8 ki pipe lo, phir joints 3 aur 4 tak 3 aur 5 ki pipes, aur tank se joint 5 tak 6 ki pipe. Chains 13, 6 aur 3 hain. 2 taps par jawab 19 hai.

**Kyun ye example?** Doosra best tap doosra sabse door joint nahi hai, kyunki wo lambi pipe share karta hai.

### Brute force

k tak end joints ka har set try karo aur union naapo. Sets ki ginti bahut tez badhti hai.

### Optimal

Aakhri joint se upar chalo. Har joint parent ko ek chain deta hai: apni best chain aur apni pipe. Parent lambi rakhta hai aur chhoti chain poori ho jaati hai. Ye chains har pipe ko ek baar cover karti hain, aur k taps ka best chunav theek k sabse lambi chains hai.

## Code likho

Input padho, `longestWet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:open-k-taps-wet-most-pipe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: tank se k sabse badi distances jodna, jisse shared pipes do baar gini jaati hain.

**Tree ko longest chains me todo, phir sabse badi chuno.**
