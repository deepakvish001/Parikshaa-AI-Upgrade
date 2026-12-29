## Samasya

**Phone ke cell ko poore international numbers mein badlo, aur jis par bharosa na ho use chhod do.**

```text
Input
1
{"std": "141", "cells": ["088290-12345", "+91 88290 12345 / 2345678", "Mob. 70140 55555, 0141-2345678"]}

Output
{"phones": [[{"ext": null, "number": "+918829012345"}], [{"ext": null, "number": "+918829012345"}, {"ext": null, "number": "+911412345678"}], [{"ext": null, "number": "+917014055555"}, {"ext": null, "number": "+911412345678"}]]}
```

Mobile do cells mein ek hi hai, ek baar zero ke saath aur ek baar `+91` ke saath, aur landline ko area code milta hai ya pehle se hai.

## Samasya samjho

- Tukda tay kram mein chheela jaata hai: extension, desh, ek zero.
- `+` aur `00` ek vaada hain: aage code aayega.
- Chheelne ke baad sirf lambai faisla karti hai.

> **Note:** Chhode hue tukde gino aur kuch dukaan ko dikhao. Jo number padha nahi gaya, wo bina reminder wala patient hai.

## Hal tak pahuncho

### Example 1: cell `0091-91234 56789 x3`, `std` 141

Extension `3` hai. Digits `00919123456789` `0091` se shuru hote hain, isliye chaar digits hat-te hain. `9123456789` mein das digits hain aur shuruaat `9` se hai: number `+919123456789` hai. Doosra `91` patient ka apna tha.

**Kyun ye example?** Isme `91` do baar hai, aur sirf ek desh ka hai.

### Brute force

Aakhri das digits ko andaaza maano, us number ko type karne ke chhe tareeke likho, aur tukda tabhi maano jab wo unme se ek ho. Rules ki achhi jaanch hai.

### Optimal

Har tukde ka extension ek pattern se kaato aur digits aur `+` rakho. Country code nishaan ya lambai se hatao, phir ek zero, phir das digits ya local number dekho.

## Code likho

Input padho, `read_phones` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per cell, c letters hai aur extra space O(c) hai.

Aam galti: `lstrip("+91")` lagana. Wo letters ka set leta hai, isliye aage ke saare nau aur ek kha jaata hai.

**Prefix tabhi hatao jab nishaan ya lambai saabit kare ki wo prefix hai.**
