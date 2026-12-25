## Samasya

**Same length ke saare patterns me ek gaane ke pattern ka serial number nikalo.**

```text
Input     Output
4         8
1 2 1 3
```

Sample 1 me pattern 1 2 1 3 se pehle dictionary order me saat patterns hain, to serial 8 hai.

## Samasya samjho

- Sirf ye matter karta hai ki dhunein barabar hain ya nahi, unke number nahi.
- Pattern kabhi number nahi chhodta: nayi dhun ko agla khaali number milta hai.
- Patterns bahut zyada hain, isliye jawab ek prime se modulo liya jaata hai.

> **Note:** Dhunon ko pattern me badalna pehla zaroori step hai.

## Hal tak pahuncho

### Example 1: teen lines, ek dhun dohraayi

Dhunein 9 4 9 lo, pattern 1 2 1 hai. Doosri line par chhota choice 1 hai, aur 1 1 ke baad 2 endings hain (1 ya 2). To do patterns pehle aate hain, aur serial 3 hai.

**Kyun ye example?** Raw dhunein 9 4 9 pattern jaisi bilkul nahi dikhti, to badalne wala step saaf dikhta hai.

### Brute force

Length n ke saare patterns banao aur dhoondho. Unki ginti Bell number hai, n = 15 par hi ek billion se zyada.

### Optimal

Hamare pattern se pehle wale patterns gino. Wo kisi jagah tak same hote hain aur wahan chhota number rakhte hain. Aisa number ab tak use hui dhunon ki ginti se bada nahi, to koi nayi dhun nahi khulti, aur har chhote choice ke endings barabar hain. Ye ginti D(left, used) = used x D(left-1, used) + D(left-1, used+1) se banti hai, D(0, used) = 1. Aakhri line se pehli tak chalo aur D ki ek hi row rakho.

## Code likho

Input padho, `patternRank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tune-pattern-serial-number-son-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: dhun ke numbers ko hi pattern maan lena, ya size ke hisaab se number dena.

**Jab har chhote choice ka future same ho, to list mat karo, guna karo.**
