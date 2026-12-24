## Samasya

**Aisi laal-hari lines gino jahan koi laal block a se lamba na ho aur koi hara block b se.**

```text
Input   Output
4 2 1   5
```

`a = 2` aur `b = 1` par length 1 se 4 tak laal aur hari endings 1 aur 1, 2 aur 1, 2 aur 2, phir 3 aur 2 hain. Length 4 ka total 5 hai.

## Samasya samjho

- `a` laal blocks ki limit hai, `b` hare blocks ki.
- Har chudi do rangon me se ek hai.
- Jawab modulo `1000000007` me.

> **Note:** Limits alag hain, isliye dono rangon ki alag ginti chahiye.

## Hal tak pahuncho

### Example 1: sakht hara niyam

n = 3, a = 3, b = 1 lo. 8 lines me se do hari saath wali GGR, RGG aur GGG fail hain, to 5 bachti hain.

**Kyun ye example?** Chhoti ginti likh kar check ho sakti hai, aur ek sakht rang ka asar dikhta hai.

### Brute force

Har line ek-ek chudi karke banao. 2^n lines hain, n = 100000 namumkin.

### Optimal

Sahi line ko aakhri block se theek pehle kaato. Wo block laal ho to length 1 se `a` hai, aur pehle wala hissa hare par khatam hota hai (ya khali hai). Isliye `red[i]`, `j` = `i - a` se `i - 1` tak `green[j]` ka jod hai, `green[0] = 1`. Hare ke liye `b` ke saath wahi. Prefix sums rakho to har length ek subtraction hai.

## Code likho

Input padho, `countSets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bangle-string-two-run-limits-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har length par pichhli `a` values dobara jodna, ya difference ko positive karna bhool jaana.

**Lines ko unke aakhri ek-rang block se gino.**
