## Samasya

**Slip wali kaunsi kitaabein late lauti, aur kitne din se?**

```text
Input              Output
3 3                2
gita atlas maths   1 gita 3
13 12 20           3 maths 5
10 12 15
```

Sample 1 mein teen farak 3, 0 aur 5 hain, isliye kitaab 1 aur 3 report hoti hain.

## Samasya samjho

- Teeno lists mein ek hi jagah ke items ek hi kitaab ke hain.
- Slip wali list baaki se choti ho sakti hai.

> **Note:** register ki ginti 1 se hai.

## Hal tak pahuncho

### Example 1: dohraya hua title

Titles `code code code`, due din `4 4 4`, slips `6 3`. `zip` sirf do triples deta hai. Pehle mein `6 > 4`, to `(1, "code", 2)` rakha jaata hai. Doosri jaldi aa gayi. Teesri kitaab ki slip nahi, to wo aati hi nahi.

**Kyun ye example?** title se kitaabein alag nahi pehchani ja sakti, sirf position se.

### Brute force

`range(len(returned))` par loop chalao aur teeno lists ko index se padho. Chalta hai, par galti se sabse lambi list par loop chala kar slips ke end ke baad pahunchna aasan hai.

### Optimal

`zip(titles, due, returned)` har jagah ka ek triple deta hai aur sabse choti list khatam hote hi rukta hai, jo missing slip wala rule hi hai. `enumerate(..., 1)` saath mein 1 se shuru hone wala number deta hai. Dono ko `for` line mein unpack karo, return din ko due din se compare karo, aur bada ho to tuple append karo. Ek pass kaafi hai.

## Code likho

Input padho, `late_books` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: number ko `titles.index(title)` se dhoondhna. Wo hamesha title ki pehli copy par ishara karta hai.

**Items jodne ka kaam `zip` ko do aur ginne ka `enumerate` ko.**
