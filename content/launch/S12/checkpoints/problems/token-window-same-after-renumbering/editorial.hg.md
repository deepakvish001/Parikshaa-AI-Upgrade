## Samasya

**M-va sabse chhota x batao jiska digit sum K jodne par nahi badalta.**

```text
Input   Output
4       1
9 1     11
9 10    -1
10 5    2
18 1
```

K = 9 ke liye theek ek carry honi chahiye. Tokens 1 se 9 aisa karte hain, 10 nahi karta, aur 11 dasva hai.

## Samasya samjho

- Window sirf digit sum hai, to do alag numbers ki window ek ho sakti hai.
- Ek sawaal me K fixed hai, to chahiye wali carries ki ginti bhi fixed hai.
- K 9 ka multiple na ho to kuch bhi lucky nahi.

> **Note:** M das lakh million tak hai, isliye tokens par ek-ek chalna mumkin nahi.

## Hal tak pahuncho

### Example 1: K = 27

K = 27 ka digit sum 9 hai, to theek ek carry chahiye. x = 3: 3 + 7 = 10 ek carry hai, phir 0 + 2 + 1 = 3, aur carry nahi, aur 30 ka sum 3 hai. x = 1 me koi carry nahi, aur 28 ka sum 10 hai.

**Kyun ye example?** Isse dikhta hai ki sirf carries ki ginti matter karti hai, ye nahi ki wo kahan hoti hain.

### Brute force

Tokens ek-ek karke check karo. Jawab 10^12 se upar ho sakta hai, to ye kabhi khatam nahi hoga.

### Optimal

Har carry ek column ke 10 ko agle column ka 1 bana deti hai aur digit sum se 9 ghata deti hai. To x theek tab lucky hai jab carries digitsum(K)/9 hon, jiske liye K ka 9 se divide hona bhi zaroori hai. ways[i][o][c] un neeche ke i digits ko ginta hai jo c carries ke baad upar carry o bhejte hain. Phir digits upar se chuno: digit d aane wali carry leta hai, aur ways batata hai ki uske neeche kitne tokens hain. Jab tak M bada hai, utne chhod do.

## Code likho

Input padho, `mthToken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-window-same-after-renumb-run]]

Time complexity O(t · 17 · 40) hai aur extra space O(17 · 20) hai.

Aam galti: Ye bhoolna ki neeche se aayi carry agli carry bana sakti hai.

**Jodne ke baad digit sum is baat se tay hota hai ki kitni carries hui.**
