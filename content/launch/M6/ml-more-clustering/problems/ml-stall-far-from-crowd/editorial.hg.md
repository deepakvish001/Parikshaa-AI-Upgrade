## Samasya

**Har stall ko ek score do jo bataye ki uske paas apne neighbours se kitni zyada khuli jagah hai.**

```text
Input   Output
1       0.875000 1.333333 0.875000 4.958333
4 1 2
0
1
2
10
```

0, 1 aur 2 wale teen stalls ka score 1 ke paas hai, aur 10 wale ke paas unse lagbhag paanch guna jagah hai.

## Samasya samjho

- `r(b)` neighbour ka hai, us stall ka nahi jiska score nikal raha hai.
- Neighbour hona dono taraf se zaroori nahi: 10 ka neighbour 2 hai, par ulta nahi.
- Dher ke liye value `0.5` division ko mumkin rakhti hai.

> **Note:** Radius aur distance mein se bada lena score ko shaant karta hai. Tab crowd ke andar saare members barabar door lagte hain, isliye chhote farq mayne nahi rakhte.

## Hal tak pahuncho

### Example 1: do ka dher aur ek alag stall

Jagah 5, 5, 8 aur k = 1. Radius 0, 0 aur 3 hain. 5 wale dono stalls ki khuli jagah 0 hai, uski jagah 0.5. 8 wale stall ke do neighbours barabar distance 3 par hain, isliye uski khuli jagah 3 hai. Scores: 1, 1 aur 3 / 0.5 = 6.

**Kyun ye example?** Isme dher bhi dikhta hai, aur aisa tie bhi jo k se zyada neighbours deta hai.

### Brute force

Har stall ke liye baaki sab ko sort karo aur lists par loop chalao. 3,000 stalls par ye 9 million distances aur 3,000 sorts hain, dheeme Python mein.

### Optimal

Squared distances poore numbers mein banao aur diagonal ko bahut bada kar do. Partition bina poore sort ke har row ka k-va sabse chhota deta hai. Rows ko us limit se compare karne par neighbour table milti hai. Dono averages uski rows ke sums hain; doosra table aur 1 / m(b) ke vector ka product hai.

## Code likho

Input padho, `lonely_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 d) simple steps, all inside NumPy hai aur extra space O(n^2) hai.

Aam galti: Stall ko distance 0 par khud ka neighbour gin lena, jisse chupchaap k - 1 lag jaata hai.

**Akela matlab apne neighbours se zyada khuli jagah.**
