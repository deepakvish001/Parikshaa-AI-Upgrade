## Samasya

**Sabse bade total ke liye tournaments chuno, jahan har khela tournament apne hisaab ka aaram maangta hai.**

```text
Input         Output
4             150
50 80 60 40
1 2 0 3
```

1, 3 aur 4 khelne par 50 + 60 + 40 milte hain. Tournament 2 in sab se zyada deta hai, par use khelne se 3 aur 4 dono ruk jaate hain.

## Samasya samjho

- `rest[i]` tournaments ginta hai, din nahi.
- Aaram tabhi lagta hai jab wo tournament khela jaaye.
- Total 32-bit integer ki range paar kar sakta hai.

> **Note:** Aaram season ke aage ja sakta hai; tab aur kuch nahi khelte.

## Hal tak pahuncho

### Example 1: badi fee jo faayde ki nahi

Fees 4, 9, 6 aur rests 0, 1, 0 lo. Ant se: tournament 3 se best 6. Tournament 2 se khelne par 9 aur baad me kuch nahi, chhodne par 6, to 9. Tournament 1 se khelne par 4 + 9 = 13. Jawab 13.

**Kyun ye example?** Har step par dono choice ka muqabla dikhta hai, aur ek aaram jo ant ke paar jaata hai.

### Brute force

Har tournament ke liye wo saare pehle wale dekho jinka aaram khatam ho chuka hai aur unke best me jodo. 100000 tournaments par karib 5 billion checks.

### Optimal

Tournament `i` par wo ya to chhodti hai, aur season `i + 1` se bachta hai, ya khelti hai, aur season `i + 1 + rest[i]` se bachta hai. Dono usi sawaal ke chhote roop hain. To array peeche se bharo; har entry ek comparison hai. Jump ko `n` par rok do.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badminton-player-rest-after-ma-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse badi fee pehle lena. Lambe aaram wali badi fee do medium fees kho sakti hai.

**Jab har choice sirf aage koodti hai, to suffixes peeche se solve karo.**
