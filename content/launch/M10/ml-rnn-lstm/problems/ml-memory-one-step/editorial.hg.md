## Samasya

**Har announcement ke naye word aur purani state se uski nayi state banao.**

```text
Input         Output
1             0.761594 -0.664037
1 3 2
1.0 0.0 0.0
0.5 0.0
0.5 -1.0
2.0 0.0
0.0 1.0
1.0 0.2
0.4 0.0
0.0 0.1
```

Teeno hisse judkar 1 aur -0.8 bante hain, aur tanh in sums ko 0.761594 aur -0.664037 bana deta hai.

## Samasya samjho

- `x` wo hai jo abhi suna; `h` wo hai jo pehle se yaad hai.
- Jawab ki row `i` sirf `x` aur `h` ki row `i` se banti hai.
- Bias `b` har row ke liye wahi hai.

> **Note:** Purani state wala hissa na ho to ye cell ek normal layer hai jo do words ke beech sab bhool jaati hai.

## Hal tak pahuncho

### Example 1: do numbers ki state

Maano word 1 hai, `W` = (0.2, 0), purani state (1, 0), `U` ki rows (0.3, 0.5) aur (0, 0), aur bias nahi hai. Word se (0.2, 0) milta hai. Purani state `U` ki pehli row chunti hai: (0.3, 0.5). Sums 0.5 aur 0.5 hain, aur tanh dono baar 0.4621 deta hai.

**Kyun ye example?** Purani state ki pehli jagah 1 hai, isliye saaf dikhta hai ki wo `U` ki row chunti hai, column nahi.

### Brute force

Har announcement aur nayi state ki har jagah lo, aur `d + k` products aur bias loops mein jodo. Sahi hai par Python mein dheema hai.

### Optimal

`x @ W` ki shape `(n, k)` hai, aur `h @ U` ki bhi. Inhe aur `b` ko jodo, jo broadcasting se har row mein jud jaata hai. Phir poori table par ek baar tanh lagao. Rows par loop ki zaroorat nahi.

## Code likho

Input padho, `remember_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k (d + k)) hai aur extra space O(n k) hai.

Aam galti: `U @ h` likhna ya `U` ko palat dena. Wo square hai, isliye program bina error ke chal kar galat numbers de sakta hai.

**Nayi state = word ka hissa, memory ka hissa aur bias ke sum ka tanh.**
