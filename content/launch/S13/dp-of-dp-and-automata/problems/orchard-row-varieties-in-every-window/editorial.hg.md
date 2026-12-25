## Samasya

**`k` varieties me `n` pedon ki wo rows gino jinme lagataar har `w` pedon me kam se kam `t` varieties hain.**

```text
Input     Output
4 4 3 3   36
```

Poori row ek hi window hai aur use saari 3 varieties chahiye, isse 6 · 6 = 36 rows milti hain.

## Samasya samjho

- Har window check hoti hai, sirf alag alag blocks nahi.
- `w` se chhoti row hamesha theek hai.

> **Note:** `k` bada hai, to state me varieties ke naam nahi ho sakte.

## Hal tak pahuncho

### Example 1: aakhri ped `A B A`

`w = 4` ho to teen purane ped maayne rakhte hain. A ka aakhri ped ant me hai aur B ka beech me, to do marks. Agla ped B ho, 1 tareeka: uska mark ant me chala jaata hai. Nayi variety ho, `k - 2` tareeke. Pehla A bina nuksaan ke nikal sakta hai.

**Kyun ye example?** Isse dikhta hai ki variety ki purani copy kisi kaam ki nahi.

### Brute force

Saari `k^n` rows bahut zyada hain. Barabar pedon ke patterns behtar hain, par 11 pedon ke 678570 patterns hain.

### Optimal

Aakhri `w - 1` pedon me har variety ke aakhri ped par mark lagao. Marks ki ginti hi varieties ki ginti hai. Naya ped ya to andekhi variety laata hai, `k` minus marks tareekon se, ya kisi dekhi variety ka mark leta hai, har mark ke liye 1 tareeke se. Phir jagahein ek se khisakti hain, aur jo mark baahar girta hai wo variety chali gayi. Window poori ho to `t` se kam varieties wale moves chhod do. States zyada se zyada `2^(w-1)` hain.

## Code likho

Input padho, `countRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-row-varieties-in-every-run]]

Time complexity O(n · w · 2^w) hai aur extra space O(2^w) hai.

Aam galti: mark ko pehli copy par hi chhod dena.

**Do states ko jod do jab koi bhi future unhe alag na bata sake.**
