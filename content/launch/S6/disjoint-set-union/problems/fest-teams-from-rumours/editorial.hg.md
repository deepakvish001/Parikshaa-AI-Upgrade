## Samasya

**Fit hone wale rumours maano, baaki reject karo, sawaalon ke jawab do, aur mumkin team lists gino.**

```text
Input   Output
4 5     same
2 1 2   unknown
2 2 3   1 4
2 1 3
3 1 3
3 1 4
```

Students 1 aur 3 dono 2 se alag hain, to wo same hain. Unke alag hone wala rumour reject hota hai. Student 4 ka koi rumour nahi, to 1 aur 4 unknown hain. Do azaad groups 4 tareeke dete hain.

## Samasya samjho

- False rumour poori tarah phenk diya jaata hai.
- Sirf maane gaye rumours se jude students ka muqabla ho sakta hai.
- Har group ko theek do tareekon se rang sakte hain.

> **Note:** Bina modulo ke tareekon ki ginti me hazaaron digits hote.

## Hal tak pahuncho

### Example 1: do differences se match

Maano 5, 6 se alag hai, aur 7, 8 se. Ek rumour kehta hai ki 6 aur 8 same hain. To 5, 6 se alag hai, jo 8 jaisa hai, jo 7 se alag hai, isliye 5 aur 7 same hain.

**Kyun ye example?** Naya link do leaders ko jodta hai, par us par rakha bit neeche ke bits ka hisaab rakhe.

### Brute force

Har line par a se maane gaye rumours me search karo, har difference par team palto, aur dekho ki b kis team me milta hai. Har baar poori search dobara hoti hai.

### Optimal

Aisa union-find rakho jisme har node parent aur ek bit rakhe: parent se alag hai ya nahi. Leader dhoondte waqt raaste ke bits xor se jodo aur path compress karo. Ek leader wale a aur b ka rishta dono bits ka xor hai. Do leaders ho to ek ko bit pa xor pb xor chahiye wale rishte ke saath jodo. Groups gino aur 2 ki utni power print karo.

## Code likho

Input padho, `teamRumours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-teams-from-rumours-run]]

Time complexity O(n + q · α(n)) hai aur extra space O(n) hai.

Aam galti: path compress karte waqt bits update karna bhool jaana.

**Parent se rishta rakho, aur rishton ko xor se jodo.**
