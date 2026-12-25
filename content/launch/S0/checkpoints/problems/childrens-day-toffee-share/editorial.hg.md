## Samasya

**Har student ka toffee share aur bachi hui toffees print karo.**

```text
Input   Output
50 8    Each: 6
        Left: 2
```

8 students ke liye 50 toffees me har ek ko 6 milti hain. 48 lagti hain, to 2 bachti hain.

## Samasya samjho

- `t` toffees ki ginti hai.
- `s` students ki ginti hai aur kabhi 0 nahi hoti.
- Toffee kaati nahi ja sakti, to share poora number hai.

> **Note:** Python me poore division ke liye `//` lagao. JavaScript me `Math.floor`.

## Hal tak pahuncho

### Example 1: ek chhoti class

17 toffees aur 5 students me har ek ko 3 milti hain. 15 toffees baant di gayi, to 17 - 15 = 2 teacher ke paas rehti hain.

**Kyun ye example?** Kuch toffees bachti hain, to dono lines me zero se alag number aata hai.

### Brute force

Har student ko ek ek toffee round dar round de sakte ho, jab tak poora round na ho paaye. Sahi hai, par toffees zyada hon to slow.

### Optimal

Share `t` ko `s` se divide karne ka poora hissa hai. Sab students milkar `each * s` toffees lete hain. Jo bachta hai wo `t` minus utna. Dono label wali lines print karo.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:childrens-day-toffee-share-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Python me `/` lagana, jo `6` ki jagah `6.25` print karta hai.

**Poora division share deta hai, aur subtraction baaki.**
