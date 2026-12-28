## Samasya

**Do-layer network ko theek karo taaki kisi bhi table size par har dancer ko sahi shares milen.**

```text
Input     Output
1         0.50000000 0.50000000
2 3 2 2   0.88079708 0.11920292
1 2 0
0 1 1
1 0
0 1
1 -1
0 -1
1 0
0 2
1 0
```

Scores (2, 2) aur (2, 0) hain. Har row ko apne total se divide karne par 0.5 aur 0.5, phir 0.8808 aur 0.1192 milta hai.

## Samasya samjho

- Row ek dancer hai aur column ek unit ya prize.
- `b1` mein har hidden unit ka ek number hai, sab dancers ke liye wahi.
- Ek dancer ke shares ka jod 1 hota hai.

> **Note:** Broadcasting NumPy ka tareeka hai jisse chhota array bade par phailaya jaata hai. Wo ye nahi poochta ki row ka matlab kya hai, isliye ittefaq se barabar sizes galti chhupa dete hain.

## Hal tak pahuncho

### Example 1: do dancers, do prizes

Exp values (1, 3) aur (6, 2) lo. Row totals 4 aur 8 hain. Sahi: (0.25, 0.75) aur (0.75, 0.25). Flat totals (4, 8) se columns divide hote hain: (0.25, 0.375) aur (1.5, 0.25). 1.5 ka share ho hi nahi sakta.

**Kyun ye example?** Table square hai, isliye galat division koi error nahi deta.

### Brute force

Ek dancer, ek unit aur ek prize ke loops sahi hain kyunki har index saaf likha hai, par badi tables par Python loops dheeme hain.

### Optimal

Har line ke paas shape likho. `X @ W1` ka shape `(n, h)` hai, aur `(h,)` shape ka `b1` pehle se uske columns se milta hai, isliye reshape hatana hai. Totals `(n, 1)` hone chahiye, isliye `keepdims=True` chahiye. Dono sudhaar chhote hain; unhe dhoondhne ke liye sab sizes alag hone chahiye.

## Code likho

Input padho, `dance_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n h (d + c)) hai aur extra space O(n (h + c)) hai.

Aam galti: Error gayab hone tak axis badalte rehna. Columns mein jodna har size par chalta hai aur ek prize ko dancers mein baant deta hai.

**n, d, h aur c sab alag rakh kar test karo, phir galat shapes chhup nahi sakte.**
