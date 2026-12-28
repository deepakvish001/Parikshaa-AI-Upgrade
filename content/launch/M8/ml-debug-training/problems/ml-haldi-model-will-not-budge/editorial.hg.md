## Samasya

**Momentum wale training loop ko aisa theek karo ki uska saara hisaab sach mein real numbers mein ho.**

```text
Input                    Output
2                        2.50000000
1 1 1 0.2500 0.00 0.00   -1.00000000
2                        4.00000000
64 -3.00                 3.00000000
1 1 1 0.2500 0.00 0.00   2.00000000
2                        16.00000000
192 5.00
```

Grey 64 yaani x = -0.5. Andaaza -1 hai, error 2, isliye weight 2 se 2.5 aur bias 0 se -1 ho jaata hai.

## Samasya samjho

- `uint8` mein sirf 0 se 255 aate hain. Wahan 64 − 128 ban jaata hai 192, ek bahut bright pixel.
- `np.zeros_like(w)` `w` ka type bhi copy karta hai, isliye poore weights se bani speed mein poore numbers hi rehte hain.
- `b` aur `u` jaise Python floats ko kuch nahi hua tha, isliye bias seekhta raha.

> **Note:** Jab `w` poora aur `step` real ho to NumPy `w -= step` se mana kar deta hai. `v[:] = ...` se likhne par decimals chupchaap kat jaate hain.

## Hal tak pahuncho

### Example 1: speed -0.7, momentum 0.9

Poore numbers wala array -0.7 ko 0 likhta hai. Agle step mein 0.9 · 0 phir 0 hai, isliye khoya hua dhakka judta bhi nahi. Floats mein utna hi doosra dhakka -1.33 deta hai.

**Kyun ye example?** Isse dikhta hai ki zyada intezaar karne se fayda nahi.

### Brute force

Seedhe Python numbers mein ye galti hoti hi nahi, par photos aur pixels ke loops dheeme hain.

### Optimal

128 ghatane se pehle photos ko `astype(np.float64)` se badlo, aur weights ko unse speed banane se pehle. Baaki loop sahi hai.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n · d) hai.

Aam galti: `w` ko float tab banana jab usse speed ban chuki ho, ya jab ghatana ho chuka ho.

**Formulas dekhne se pehle apne arrays ke types dekho.**
