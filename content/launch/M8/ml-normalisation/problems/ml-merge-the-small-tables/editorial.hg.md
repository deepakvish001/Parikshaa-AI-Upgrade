## Samasya

**Workers ki chhoti reports se poore batch ka mean aur variance dobara banao.**

```text
Input            Output
2                0.333333333
2 2              3.000000000 6.000000000 2.000000000
3 1              10.000000000 0.750000000 0.500000000
2.0000 10.0000   0.750000000
6.0000 10.0000   5.000000000 2.000000000 2.000000000
4.0000 1.0000
0.0000 0.0000
1 1
4
5.0000
2.0000
```

Worker 1 ki teen rows merged mean 3 se 1 door hain aur worker 2 ki row 3 door hai. Isliye variance (3 · (4 + 1) + 1 · (0 + 9)) / 4 = 6 hai.

## Samasya samjho

- Har variance worker ke **apne** mean ke aas paas naapa gaya hai.
- `var` workers ko unki rows se weigh karta hai; `plain` aur `share` nahi.
- Ek row wala worker hamesha variance 0 batata hai.

> **Note:** Har worker par 2 rows hon to `share` aadha hota hai: aisi table se level karne par spread bahut chhota milta hai. Isiliye chhote batches mein workers apni statistics baantte hain.

## Hal tak pahuncho

### Example 1: do workers, rows 1, 3 aur 8

Worker 1 ke paas 1 aur 3 hain: mean 2, variance 1. Worker 2 ke paas 8 hai: variance 0. Merged mean 12 / 3 = 4 hai. Variance (2 · (1 + 4) + 1 · (0 + 16)) / 3 = 26 / 3 hai. Rows se: (9 + 1 + 16) / 3, wahi.

**Kyun ye example?** Ek worker ka apna spread hai aur doosre ka sirf gap, isliye dono hisse alag alag dikhte hain.

### Brute force

Usi ginti, mean aur variance ki rows bana lo aur definition lagao. Sahi hai, par har row ka kaam dobara karta hai.

### Optimal

Apne mean ke bajay kisi aur point se naapo to table ki average squared doori theek us point tak ke gap ke square jitni badhti hai, kyunki cross terms ka sum 0 hota hai. Apna variance plus gap ka square, counts se weigh karo.

## Code likho

Input padho, `merge_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · D) hai aur extra space O(K · D) hai.

Aam galti: Squares ka mean minus mean ka square lagana. Means das lakh ke paas hon to squares 10 ki power 12 ke paas hote hain, aur 0.04 ka variance rounding mein doob jaata hai.

**Poore ka spread hisson ke andar ka spread plus unke beech ka spread hai.**
