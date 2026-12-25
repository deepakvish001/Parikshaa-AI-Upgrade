## Samasya

**Lamps ke wo pairs gino jinka pehla saath wala blink second `L` ke baad na ho.**

```text
Input       Output
5 12        6
4 6 3 5 4
```

Second 12 tak chhe pairs milte hain: dono 4, har 4 ka 6 ke saath, har 4 ka 3 ke saath, aur 6 ka 3 ke saath. Period 5 wala lamp hamesha der se milta hai.

## Samasya samjho

- Periods `a` aur `b` ka pehla saath wala blink unka least common multiple hai, `a · b / g`, jahan `g` unka gcd hai.
- Barabar periods apne pehle blink par milte hain, par tabhi jab wo period `L` se zyada na ho.
- `n` 100000 tak hai, par alag periods zyada se zyada 50000 hain.

> **Note:** Product `a · b` ka bound `L · g` hai, isliye wo har gcd ke liye alag hai.

## Hal tak pahuncho

### Example 1: do shared primes

Periods 6 aur 12 lo, aur `L = 12`. `D = 6` ke liye lamps 6 · 1 aur 6 · 2 hain. `g = 6` par `u · v` ka bound 12 · 6 / 36 = 2 hai, to pair gina jaata hai. `g = 3` par bound 1 hai aur sign minus hai: isse lamp 6 ka khud ke saath wala pair wapas hatta hai, jise `D = 3` ne aise gina tha jaise uska gcd 3 ho. `g = 1` ya 2 par bound 0 hai.

**Kyun ye example?** Isse dikhta hai ki ek hi `D` kai `g` ke kaam aata hai, aur har ek ka apna bound hai.

### Brute force

Periods ke har pair ko gcd se test karo. Barabar periods ko group karne par bhi ye 1.25 billion pairs hain.

### Optimal

Gcd `g` fix karo. `g` ke multiples me `a · b ≤ L · g` wale saare pairs lo, aur bade gcd ko Möbius function se hatao: `g · d` ke multiples ka sign `μ(d)` hai. `D = g · d`, `a = D · u`, `b = D · v` rakho. Tab `u · v ≤ L · g / D²`. Ek `D` ke liye uske multiples ke prefix counts har `u` ka jawab ek step me dete hain. Saare pairs `(D, g)` milakar lagbhag `A · log² A` lagta hai. Ant me self pairs hatao aur aadha karo.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lab-lamps-first-joint-blink-run]]

Time complexity O(n + A · log² A), A is the largest period hai aur extra space O(A · log A) hai.

Aam galti: `n` self pairs ghata dena. `L` se bade period wala lamp khud ke saath kabhi gina hi nahi gaya tha.

**Jab bound gcd par depend kare, to gcd aur Möbius divisor dono saath rakho.**
