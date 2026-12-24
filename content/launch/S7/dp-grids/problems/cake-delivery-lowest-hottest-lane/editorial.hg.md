## Samasya

**Aisa raasta dhoondho jiska sabse garam block jitna ho sake thanda ho, aur wo temperature batao.**

```text
Input      Output
2 3        34
30 31 50
35 34 32
```

Teen raaste hain. Unke sabse garam blocks 50, 35 aur 34 hain, to best 34 hai.

## Samasya samjho

- Raaste ka sirf sabse zyada temperature ginta hai.
- Moves sirf right aur down hain.
- Start block bhi ginta hai.

> **Note:** Sabse chhote total wale raaste me bahut garam block ho sakta hai, isliye jod yahan bhatkata hai.

## Hal tak pahuncho

### Example 1: peak wala farak

Rows `4 9` aur `6 5` lo. Right phir down me 4, 9, 5 aate hain, peak 9. Down phir right me 4, 6, 5, peak 6. Table me 4, phir 9 aur 6, aur aakhir me max(5, min(9, 6)) = 6.

**Kyun ye example?** Isse pehle do raaston ka min aur phir block ke saath max dikhta hai.

### Brute force

Har raasta chalo aur uska sabse garam block yaad rakho. 300 rows aur columns par raaste 10 ki power 170 se zyada hain.

### Optimal

Block tak raasta upar se ya baayein se aata hai. Chhote peak wala lo, phir block ka temperature bada ho to peak wahan tak badhao: `peak = max(temp, min(up, left))`. Ek row ka array kaafi hai.

## Code likho

Input padho, `coolestPeak` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cake-delivery-lowest-hottest-l-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har step par thanda agla block chunna.

**Path DP me values ko plus ke alawa max se bhi jod sakte hain.**
