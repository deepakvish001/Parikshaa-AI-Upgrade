## Samasya

**Laal aur peeli laltain taangne ke tareeke gino.**

```text
Input       Output
5 2 1 1 1   18
```

Teen colour words hain. RRY aur YRR me do laal ke beech ek khaali khamba chahiye aur har ek ke 4 tareeke. RYR me koi nahi, 10 tareeke. Total 18.

## Samasya samjho

- Sirf ek rang ke do padosiyon ko khaali khambe chahiye.
- Laal aur peele ke beech koi niyam nahi.
- Ek rang ki laltain ek jaisi hain, to tareeka bas har khambe ka rang hai.

> **Note:** Beech me doosre rang ki laltain ho to us jodi ka niyam khatam.

## Hal tak pahuncho

### Example 1: sab ek rang

7 khambe, 3 laal, `p = 1` lo. Do jodiyon me har ek ko 1 khaali khamba chahiye, to 2 khambe reserve. Baaki 2 khaali khambe 4 gaps me: `C(5, 3) = 10` tareeke.

**Kyun ye example?** Isse gap wala hissa akele dikhta hai, rang milaane se pehle.

### Brute force

Har khambe par khaali, laal ya peela aazmao. Ye `3^n` bharaav hain.

### Optimal

Rang kram me likho. L lambai ke ek rang wale block me L - 1 jodiyan gap maangti hain. To `x` laal blocks me `r - x` aisi laal jodiyan hain, blocks kitne bhi lambe hon. Blocks baari baari aate hain, to peele ki ginti `z`, `x - 1`, `x` ya `x + 1` hai. Laal laltain `x` blocks me `C(r-1, x-1)` tareekon se bantti hain, peeli bhi waise. `x = z` ho to koi bhi rang shuru kar sakta hai. `(r-x)·p + (y-z)·q` khambe hatao aur bache hue `r + y + 1` gaps me baanto.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-colour-lanterns-spaced-apa-run]]

Time complexity O(n + r) hai aur extra space O(n) hai.

Aam galti: blocks barabar hon to 2 ka factor bhool jaana.

**Jab kharcha sirf blocks ki ginti se tay ho, to words blocks se gino, phir khaali jagah baanto.**
