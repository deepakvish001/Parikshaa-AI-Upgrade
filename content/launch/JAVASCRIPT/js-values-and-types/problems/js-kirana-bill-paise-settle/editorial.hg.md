## Samasya

**Har bill ke liye payment sahi hai, zyada hai ya kam, aur kitne rupaye paise se?**

```text
Input               Output
3                   EXACT
2 0.30              CHANGE 3.50
0.10 0.20           SHORT 0.05
1 10.00
6.50
3 100.00
40.00 40.00 20.05
```

Pehle bill mein prices 0.10 aur 0.20 hain. Floating numbers ki tarah jodne par 0.30000000000000004 aata hai, par paise mein ginne par theek 30, jo payment se milta hai.

## Samasya samjho

- Har amount mein point ke baad do digits hain, to har amount poore paise hai.
- Text `x` kabhi negative nahi: aage wala word batata hai ki paisa kis taraf jaayega.

> **Note:** `toFixed` string return karta hai, isliye use bilkul aakhir mein lagao.

## Hal tak pahuncho

### Example 1: das rupaye ka note

Customer 4.35 aur 2.20 ke items ke liye 10.00 deta hai. Paise mein ye 435 aur 220 hain, bill 655 aur payment 1000. Farak 345 hai, positive, to jawab CHANGE 3.45.

**Kyun ye example?** isme rupaye se paise aur wapas text tak poora raasta dikhta hai.

### Brute force

Har amount ko point par todo aur rupaye, paise haath se carry ke saath jodo. Exact hai, par lamba, aur galti ki kai jagah.

### Optimal

Binary floating numbers zyaadatar decimal fractions nahi rakh sakte, isliye sum thoda sa khisak jaata hai. Har amount ko 100 se guna karke round karo, kyunki product khud poore number se thoda neeche ho sakta hai. Saare sums safe integer limit se bahut neeche hain. Farak ko 100 se bhaag do aur `toFixed(2)` se likho.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle rupaye jodkar `===` se compare karna, ya paise ke liye `Math.floor` lagana.

**Paisa integers mein gino aur format sirf aakhir mein karo.**
