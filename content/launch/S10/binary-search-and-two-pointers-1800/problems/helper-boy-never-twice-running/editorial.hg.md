## Samasya

**Wo sabse chhoti taakat nikaalo jisse porter limited aur non-consecutive madad se gate n pahunche.**

```text
Input   Output
4 3 2   7
1 2 7
2 3 9
3 4 2
```

Taakat 7 par sirf 9 wali gali par madad chahiye. Kam par 7 aur 9 wali galiyon par lagataar madad chahiye, jo mana hai.

## Samasya samjho

- Taakat sirf akele chali galiyon par matter karti hai.
- `k` har madad wala chakkar ginta hai, dohrayi gali bhi.
- Aage-peeche jaana allowed hai, aur usse ladke ko aaram mil sakta hai.

> **Note:** Zyada taakat wala porter har kam taakat wala safar copy kar sakta hai, to jawab pehla haan hai.

## Hal tak pahuncho

### Example 1: sirf aaram ke liye detour

Galiyan 1-2 aur 2-3 lo, dono height 6, `k = 2` aur `x = 1`. Sirf inhi galiyon se doosri madad pehli ke turant baad aati. Ab height 1 ki gali 2-4 jodo. 1-2 par madad lo, 2-4-2 akele chalo taaki ladka aaram kar le, phir 2-3 par madad lo.

**Kyun ye example?** Isse ek aisi side gali dikhti hai jo sirf aaram ke liye chali jaati hai.

### Brute force

Har height ko taakat maan kar har baar slow search karo.

### Optimal

0 aur gali heights par `x` ka binary search karo. Ek `x` ke liye har gate ke do states banao: rested, ya abhi madad li. Kisi bhi state se `h <= x` wali gali doosre gate ke rested state par cost 0 se le jaati hai. `h > x` wali gali sirf rested state se chalti hai aur helped state par cost 1 se le jaati hai. 0-1 BFS gate `n` ke liye sabse kam madad nikaalta hai, aur check tab pass hai jab wo `k` tak ho. Halki gali par ladka bulane ka koi fayda nahi.

## Code likho

Input padho, `leastStrength` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:helper-boy-never-twice-running-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: har gate ki ek hi best value rakhna aur ye bhool jaana ki ladka rested hai ya nahi.

**Jab niyam pichhle step ko dekhe, to wo step state me daalo.**
