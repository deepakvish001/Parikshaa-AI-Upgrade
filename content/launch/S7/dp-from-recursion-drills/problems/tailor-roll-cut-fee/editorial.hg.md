## Samasya

**Poora roll kaatne se sabse zyada paisa batao, har cut ke f rupaye dene ke baad.**

```text
Input   Output
5 3 2   14
2 7 9
```

2 aur 3 metre ke tukde 16 kamate hain, aur ek cut ke 2 lagte hain, to 14 bachte hain.

## Samasya samjho

- `price[len]` us lambai ke ek tukde ki kamai hai.
- k se lambe tukde nahi bikte.
- Jawab negative ho sakta hai, kyunki poora roll use karna hai.

> **Note:** State: kitne metre bache. Transition: pehla tukda chuno, kapda bache to ek fee do. Base case: bacha hua ek hi tukda bikta hai.

## Hal tak pahuncho

### Example 1: chaar metre ka roll

k = 2, daam 3 aur 8, aur f = 1 lo. best(1) = 3. best(2) = max(8, 3 − 1 + 3) = 8. best(3) = max(3 − 1 + 8, 8 − 1 + 3) = 10. best(4) = max(3 − 1 + 10, 8 − 1 + 8) = 15.

**Kyun ye example?** Yahan 2 metre ke do tukde jeette hain, aur fee tay karti hai ki chhote tukde kitna ghata dete hain.

### Brute force

Pehle tukde par recursion karo aur baaki ko har baar dobara solve karo. 2000 metre ko baantne ke tareeke ginti se bahar hain.

### Optimal

Sirf bache hue metres maayne rakhte hain, to kul n alag states hain. best[x] ko 1 se upar nikaalo: ya to x ko ek tukda becho, ya x se chhota pehla tukda lo, ek fee do, aur best[x − len] jodo jo pehle se pata hai. Ye zyada se zyada 2000 × 100 steps hain.

## Code likho

Input padho, `bestCloth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-roll-cut-fee-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: aakhri tukde par bhi fee lagana, ya max ko 0 se shuru karke negative jawab kho dena.

**Pehle tukde ka ek choice, baaki ke liye ek chhoti state.**
