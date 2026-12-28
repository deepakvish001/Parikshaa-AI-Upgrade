## Samasya

**Patterns ki taakat ko variance ke shares mein badlo aur itne kam mazboot patterns rakho ki chaha gaya percent mil jaaye.**

```text
Input     Output
2         16.000000 4.000000 4.000000 1.000000
5 4 80    0.640000 0.160000 0.160000 0.040000
8 4 4 2   2 22
3 9 90    0.000000 0.000000 0.000000
0 0 0     0.000000 0.000000 0.000000
          0 9
```

Shares 0.64, 0.16, 0.16 aur 0.04 hain. Do patterns ke baad jod 0.80 hai, jo theek chahe gaye 80 percent ke barabar hai.

## Samasya samjho

- Divisor n - 1 variances ko badalta hai par shares ko nahi, kyunki wo cancel ho jaata hai.
- Shares kabhi badhte nahi, isliye sabse mazboot pehle lene se hamesha sabse kam patterns lagte hain.
- Averages bhi store karne padte hain, warna table wapas nahi banegi.

> **Note:** Sample 1 mein store hue 22 numbers table ke 20 se zyada hain. Patterns rakhne se jagah tabhi bachti hai jab table dono taraf se badi ho.

## Hal tak pahuncho

### Example 1: teen meters ka ek hafta

n 7 hai aur taakat 6, 6, 3 hai, 85 percent chahiye. Squares 36, 36, 9 hain, milkar 81. Shares 0.444, 0.444, 0.111 hain. Running sum 0.444, 0.889 hai: do patterns kaafi hain. Store hue numbers 7 · 2 + 3 · 2 + 3 = 23 hain.

**Kyun ye example?** Seedhi taakat se shares 0.4, 0.4, 0.2 hote, aur teen patterns zaroori lagte.

### Brute force

Har k ke liye pehle k shares dobara jodo. 300 patterns par ek case mein kareeb 45,000 jod hain, jo chalta hai par wahi jod dohraata hai.

### Optimal

Poore array ka square ek saath lo, n - 1 se divide karo, phir total se. `cumsum` pehle 1, 2, ... patterns ka share deta hai. Use chahe gaye hisse se compare karo, chhoti si chhoot ghatakar: pehli true jagah, plus ek, hi k hai. Divide karne se pehle dekho ki total 0 to nahi.

## Code likho

Input padho, `keep_enough` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) hai aur extra space O(r) hai.

Aam galti: Chhoot chhod dena. 0.1 ke das shares ka jod floating point mein 1 se zara kam aata hai, isliye 100 percent kabhi nahi milta.

**Taakat ko compare karne se pehle uska square lete hain.**
