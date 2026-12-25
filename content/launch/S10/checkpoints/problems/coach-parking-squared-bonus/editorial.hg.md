## Samasya

**Greedy attendant jitni coaches park karta hai unke square ki expected value nikalo.**

```text
Input                    Output
6 2                      499122183
100 100 50 100 100 100
```

Doosre sample me coach tabhi fit hoti hai jab teen me se do padosi bays khali hon, chance 3 / 8. Tab theek 1 coach aati hai, to average bonus 3 / 8 hai.

## Samasya samjho

- `a[i]` percent hai, to chance `a[i] / 100` hai aur baaki chance me bay bhara hai.
- Attendant har coach ke baad, aur har bhare bay ke baad, ginti dobara shuru karta hai.
- Average ka square, square ka average nahi hota.

> **Note:** Bay i par coach tabhi khatam hoti hai jab i par khatam hone wale khali hisse ki length k ka multiple ho.

## Hal tak pahuncho

### Example 1: do bays, ek bay wali coaches

2 bays lo, k = 1, dono 1 / 2 chance se khali. X 0, 1, 1 ya 2 hai, har ek 1 / 4 chance se. X ka average 1 hai, par X ke square ka average 6 / 4 hai.

**Kyun ye example?** Isse dikhta hai ki square ko coaches ke pairs chahiye, sirf average ginti nahi.

### Brute force

Bays ke saare patterns try karo aur har ek me gino. Ye har bay ke saath double hota hai, to sirf chhoti rows me chalta hai.

### Optimal

f[i] ko i par coach khatam hone ka chance maano. i tak ke k bays khali hone chahiye, aur bay i - k bhara ho ya khud kisi coach ka end ho, to f[i] = W · (f[i-k] + q), jahan q bay i - k bhare hone ka chance hai. X² events ka sum plus do guna pairs hai. Isliye g[i] rakho, jo i par coach wale cases me pehle wali coaches ki expected ginti hai. Wo W · (g[i-k] + f[i-k] + q · F) hai, jahan F bay i - k se pehle wali coaches ki expected ginti hai. W ek window ka product hai, zeros ki ginti ke saath.

## Code likho

Input padho, `expectedBonus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coach-parking-squared-bonus-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: expected ginti ka square lena, ya running product me zero ko rehne dena.

**Expected square events aur events ke pairs par sum hai.**
