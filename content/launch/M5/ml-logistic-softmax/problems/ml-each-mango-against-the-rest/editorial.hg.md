## Samasya

**Aam ki har kism ke liye poore gradient steps se ek haan/nahi model train karo, phir har naye aam ke liye best score wali kism batao, ya pata nahi bolo.**

```text
Input            Output
1                1 2.250000000
4 1 2 3 1 1.00   2 0.375000000
1.000 1          1 0.187500000
2.000 1
-1.000 2
-2.000 2
3.000
-0.500
0.250
```

Ek step ke baad do models ke weights 0.75 aur -0.75 hain aur base 0. Clue 3 par kism 1 ka score 2.25 aata hai.

## Samasya samjho

- Har model saare aam dekhta hai; sirf haan/nahi ki list uski apni hai.
- 0 se kam score ka matlab aadhe se kam chance, yaani nahi.
- Jin kismon ka koi aam likha nahi, un sabka model ek jaisa hai, isliye unke scores barabar aate hain.

> **Note:** Do models ek saath haan bol sakte hain. Tab bada score faisla karta hai, halaanki models ne ek doosre ke scores kabhi nahi dekhe.

## Hal tak pahuncho

### Example 1: ek line par teen kismein

Aam -2 (kism 1), 0 (kism 2) aur 2 (kism 3) par hain. Rate 1 ke ek step ke baad saare bases -0.5 / 3 hain aur weights -2 / 3, 0 aur 2 / 3. Point 0 par saare scores -0.166667 hain, isliye jawab pata nahi hai, jabki kism 2 ka aam wahin rakha hai.

**Kyun ye example?** Beech wali kism is tareeke ke liye mushkil hai: ek weight "na left, na right" nahi bol sakta.

### Brute force

Ek ek model, aamon aur clues par loops ke saath. Limits par ye sau million se zyada chhote steps hain, seedhe Python ke liye bahut zyada.

### Optimal

Kismon ke column ko 1 se $K$ wali row se milao: `(n, K)` shape ka table $Y$. Clues ke aage 1 ka column rakho aur models ko matrix $W$ ke columns banao. Ek step hai `P = sigmoid(A @ W)` aur `W -= rate * A.T @ (P - Y) / n`. Naye aamon ke liye row ka maximum lo, uske paas wale scores par nishaan lagao, aur nishaanon par `argmax` pehla wala deta hai. Jahan maximum negative ho wahan 0 rakho.

## Code likho

Input padho, `sort_mangoes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d K steps) hai aur extra space O((n + m) K) hai.

Aam galti: Aise shares use karna jinka sum 1 ho. Tab ek kism ka haan baaki ko neeche dabata hai, aur "sab nahi bolein" ho hi nahi sakta.

**Har kism ka ek sawaal, har sawaal ka ek column, aur best score jawab deta hai.**
