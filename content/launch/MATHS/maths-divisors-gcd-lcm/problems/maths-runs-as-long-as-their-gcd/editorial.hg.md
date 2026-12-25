## Samasya

**Un runs ko ginno jinka gcd unke dinon ki ginti ke barabar hai.**

```text
Input     Output
4         2
2 4 6 3
```

Runs (2, 4) aur (4, 6) ka gcd 2 hai aur din 2, to jawab 2 hai.

## Samasya samjho

- Run lagataar dinon ka block hai.
- Box size us block ka gcd hai.
- Box size ko dinon ki ginti se milana hai, kisi bikri ke number se nahi.

> **Note:** Ek akela din tabhi matched hai jab uska number 1 ho.

## Hal tak pahuncho

### Example 1: 3 ke teen din

3, 3, 3 lo. Har run ka gcd 3 hai. Sirf 3 din wala run match karta hai, aur aisa ek hi hai. To jawab 1.

**Kyun ye example?** Isse dikhta hai ki bada gcd kaafi nahi; length uske barabar honi chahiye.

### Brute force

Har din se shuru karo, run badhao aur gcd rakho. 100000 dinon me ye lagbhag 5 billion steps hain, bahut slow.

### Optimal

Aakhri din `r` fix karo. Left jaate hue gcd same rehta hai ya chhota divisor banta hai, isliye lagbhag 30 alag values hi hoti hain. Har value pehle dinon ki ek range leti hai. Ye groups din `r - 1` ke groups se banao: har ek ka `a[r]` ke saath gcd lo, barabar padosi jodo aur akela `a[r]` add karo. Gcd `g` wale group me sirf pehla din `r - g + 1` sahi length deta hai. Wo din range me ho to gino.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-runs-as-long-as-their-gc-run]]

Time complexity O(n · log V) hai aur extra space O(log V) hai.

Aam galti: do groups milte waqt baad wala pehla din rakhna. Jude group me sabse pehla din rehna chahiye.

**Har right end par gcd ki kam alag values hi saare blocks ko sasta banati hain.**
