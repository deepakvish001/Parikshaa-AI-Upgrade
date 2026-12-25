## Samasya

**Har din-range ke liye uske andar sabse lamba stretch batao jisme sabse oonchi aur neechi reading ka fark d se zyada na ho.**

```text
Input         Output
6 2 1         3
5 6 5 6 9 8   3
2 6
1 3
```

Readings 5, 6, 5, 6 me fark zyada se zyada 1 hai, par 9 unse bahut door hai.

## Samasya samjho

- Limit poore stretch par hai, sirf padosi dinon par nahi.
- Stretch l ya uske baad shuru ho aur r ya usse pehle khatam ho.
- Saare sawaalon me d same hai.

> **Note:** d kabhi nahi badalta, isliye har start ka sabse door end ek hi baar nikaal sakte ho.

## Hal tak pahuncho

### Example 1: ek range jisme stretch kat-ta hai

Readings 1, 4, 4, 4, 4 aur d = 0 lo. Har position ke sabse door end 1, 5, 5, 5, 5 hain. Range 1 se 3 me din 3 tak pahunchne wala pehla start din 2 hai, jo 2 din deta hai. Usse pehle ka start, din 1, 1 din deta hai. Jawab 2.

**Kyun ye example?** Din 2 wala stretch asal me din 5 tak jaata hai, to use r par kaatna padta hai.

### Brute force

Har range par window dobara khisakao. 30000 din par 30000 sawaalon ke saath ye bahut slow hai.

### Optimal

f(i) wo sabse door din hai jahan i se shuru steady stretch khatam ho sakta hai; ek maximum queue aur ek minimum queue wale two pointers sab nikaal dete hain. f kabhi ghatta nahi. Isliye range me f(i) ≥ r wale starts p se shuru hone wala suffix hain, aur unme best r − p + 1 hai. p se pehle wale starts range ke andar hi khatam hote hain, to unki lengths f(i) − i + 1 waisi hi chalti hain; unka maximum sparse table se lo.

## Code likho

Input padho, `steadyStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-steady-river-stretch-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: saari poori lengths ka range maximum lekar r − l + 1 se cap karna, jo r ke paar pade stretch par bharosa kar leta hai.

**Jab ends sirf right chalte hain, to query pehle border chhoone wale start par do hisson me bat jaati hai.**
