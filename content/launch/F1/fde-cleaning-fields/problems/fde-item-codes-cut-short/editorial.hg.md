## Samasya

**Code ke khoye hue zeros wapas do, par jin codes ka kuch nahi khoya unhe mat chhedo.**

```text
Input                                                              Output
1                                                                  {"codes": ["000417", "001200", "OT-9", "000305", "000088"]}
{"width": 6, "cells": [417, "1200.0", "OT-9", " 000305 ", 88.0]}
```

`417` aur `88.0` ke aage zeros lagte hain, `1200.0` apne do zeros bachata hai, aur `OT-9` waisa hi rehta hai.

## Samasya samjho

- Cell text, poora number, ya `.0` wala number ho sakta hai.
- Width kam se kam wali hai. Lambe codes kabhi nahi kaate jaate.

> **Note:** Asli ilaaj shuruaat mein hai: code wale column ko text ki tarah import karo. Jab tak har dukaan ye nahi karti, ye function darwaaze par pehra deta hai.

## Hal tak pahuncho

### Example 1: width 5 ki list, cells `300.0` aur `GL-8.0`

`300.0` ke ant mein `.0` hai aur `300` poora digits hai, isliye wo `300` aur phir `00300` banta hai. `GL-8.0` mein `.0` se pehle ka hissa poora digits nahi hai. Na kuch kat-ta hai na judta hai.

**Kyun ye example?** Isme ek ant hai jo hatna chahiye, aur ek jo waisa hi dikhta hai par rehna chahiye.

### Brute force

Poore cell ke liye ek pattern, digits aur shaayad `.0`, ek baar mein bata deta hai ki cell number hai ya nahi, aur ek loop zeros jodta hai.

### Optimal

Intern ke code mein do bugs hain. `rstrip(".0")` ant ke saare dots aur zeros kha jaata hai, isliye `endswith` dekho aur do letters kaato. Aur `zfill` har code par chal raha tha, isliye pehle `isdigit` poocho.

## Code likho

Input padho, `fix_code` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per list hai aur extra space O(1) hai.

Aam galti: `replace(".0", "")` se theek karna. Ye `7.05` ke beech mein bhi kaat-ta hai aur use `75` bana deta hai.

**Code digits se bana naam hai, number kabhi nahi.**
