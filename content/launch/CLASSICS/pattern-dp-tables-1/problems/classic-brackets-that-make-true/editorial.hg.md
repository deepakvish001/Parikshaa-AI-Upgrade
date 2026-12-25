## Samasya

**Votes ki line ki wo full bracketings gino jo `T` par khatam hoti hain, modulo `1000000007`.**

```text
Input   Output
T|T&F   1
```

`T|T&F` me aakhri rule ya to `|` hai ya `&`. `&` aakhri ho to value `F` hai; `|` aakhri ho to `T` hai.

## Samasya samjho

- `expr` me `n` votes aur `n - 1` rules hain, baari-baari.
- Full bracketing kaam ka poora order tay karti hai, isliye `n = 3` par do hoti hain.
- Ek hi vote ho to jawab `1` ya `0` hai.

> **Note:** Ginti bahut tez badhti hai, isliye sirf remainder print hota hai. Har step par same values wali do bracketings bhi do hi gini jaati hain.

## Hal tak pahuncho

### Example 1: XOR wali line

`F^T^F` lo. Pehla `^` aakhri ho to right hissa `T^F` `T` hai, aur `F^T` `T` hai. Doosra `^` aakhri ho to left hissa `F^T` `T` hai, aur `T^F` `T` hai. Dono `T` dete hain, to jawab 2 hai.

**Kyun ye example?** Isme XOR ke dono mile-jule case chahiye: false ke saath true, aur true ke saath false.

### Brute force

Har bracketing ki value banao. 200 votes par unki ginti me 100 se zyada digits hain, to ye kabhi khatam nahi hoga.

### Optimal

Koi ek rule sabse aakhir me lagta hai. Wo line ko left aur right hisse me baant deta hai, jinki bracketing alag-alag hoti hai. Isliye har stretch ke `yes` aur `no` ginti rakho. Left ki ginti `a, b` aur right ki `c, d` ho to `(a+b)(c+d)` jodiyan hain. AND unme se `a*c` me `T` deta hai, OR `b*d` ko chhod kar sab me, XOR `a*d + b*c` me. Chhote stretches lambe se pehle solve karo.

## Code likho

Input padho, `yesWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-brackets-that-make-tru-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: sirf `T` ki ginti rakhna. XOR aur OR ko ye bhi jaanna hota hai ki koi side kitni baar false hai.

**Jab jawab aakhri operation par tika ho, to wahin se kaato aur dono natije gino.**
