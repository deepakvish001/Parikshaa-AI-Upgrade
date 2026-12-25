## Samasya

**Saare rolls ke baad goti kahan hai, ye nikalo.**

```text
Input           Output
7               30
6 6 6 6 4 5 2
```

Rolls 6, 6, 6, 6 aur 4 goti ko 28 tak laate hain. Agla 5 mana ho jaata hai kyunki 33, 30 se aage hai. Aakhri 2 use theek 30 par laata hai.

## Samasya samjho

- `n` rolls ki ginti hai, aur rolls kram se aate hain.
- Goti 0 se shuru hoti hai.
- Jo roll 30 se aage le jaaye, wo poora bekaar jaata hai.

> **Note:** Lambe roll par goti 30 par ja kar nahi rukti. Wo jahan thi wahi rehti hai.

## Hal tak pahuncho

### Example 1: finish ke paas

Maan lo rolls 6, 6, 6, 6, 3, 4 aur 3 hain. Chaar rolls ke baad goti 24 par hai, aur 3 ke baad 27 par. 4 use 31 par le jaata, to kuch nahi hota. 3 theek 30 par le jaata hai, to goti ghar pahunch gayi.

**Kyun ye example?** Isme ek mana hua roll aur ek exact landing hai, yahi do zaroori case hain.

### Brute force

Goti ka poora raasta ek list me likho, square dar square, aur aakhri entry padho. Ye chalta hai, par list ki zaroorat nahi.

### Optimal

Position ke liye ek number rakho jo 0 se shuru ho. Har roll padho. Agar position plus roll 30 se zyada nahi, to roll jodo. Warna position waisi hi rehne do. Loop ke baad position print karo.

## Code likho

Input padho, `tokenPosition` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ludo-token-exact-finish-rolls-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `<=` ki jagah `<` likhna. Tab goti kabhi square 30 tak nahi pahunchti.

**Chaal chalne se pehle use parkho.**
