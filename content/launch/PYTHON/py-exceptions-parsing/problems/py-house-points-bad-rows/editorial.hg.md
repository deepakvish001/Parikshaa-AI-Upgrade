## Samasya

**Har row sahi house mein kaise jude jabki tooti rows sirf report hon?**

```text
Input       Output
4           red 12
red=10      blue -5
blue = -5   bad 3
green=ten
red=2
```

Rows 1, 2 aur 4 sahi hain, to `red` ka total 12 aur `blue` ka -5. Row 3 `int` mein fail hoti hai, to uska number list hota hai aur `green` banta hi nahi.

## Samasya samjho

- House aur points ke aas paas ke spaces maayne nahi rakhte, par `Red` aur `red` do alag houses hain.
- Row numbers mein khali rows bhi gini jaati hain.

> **Note:** galat row totals mein koi nishaan nahi chhodni chahiye.

## Hal tak pahuncho

### Example 1: pehle tooti row

Rows `sun=x` aur `sun=3` lo. Pehli `sun` aur `x` mein tootti hai, aur `int` raise karta hai, to row 1 note hoti hai. Doosri chalti hai, to `sun` abhi 3 ke saath banta hai.

**Kyun ye example?** ye dikhata hai ki dictionary tabhi badalti hai jab row sahi saabit ho.

### Brute force

`=` khud dhoondho, number ko pattern se check karo, phir jodo. Chalta hai, par lamba hai aur `int` jo maanta hai wo sab batana padta hai.

### Optimal

Khali rows chhodo. `try` ke andar `row.split("=", 1)` ko do naamon mein kholo, jo `=` na hone par `ValueError` deta hai. House strip karo aur points `int` se convert karo, jo wahi error deta hai. Khali house par khud raise karo. `except` mein row number likho; `else` mein `get` se dictionary mein jodo.

## Code likho

Input padho, `add_points` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total characters) hai aur extra space O(total characters) hai.

Aam galti: conversion se pehle dictionary mein likhna, jisse galat row se 0 wala house ban jaata hai.

**Pehle parse karo, aur data sirf `else` mein badlo.**
