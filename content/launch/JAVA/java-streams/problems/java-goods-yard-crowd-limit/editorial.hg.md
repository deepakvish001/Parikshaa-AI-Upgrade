## Samasya

**Kis change par platform mein pehli baar `cap` se zyada log hote hain, aur tab tak sabse bada count kya tha?**

```text
Input        Output
5 10         4 11
4 -9 8 3 5
```

Counts 4 hain, phir 0 kyunki sirf 4 log hon to 9 nahi ja sakte, phir 8, phir 11. Aakhri wala 10 ki limit paar karta hai.

## Samasya samjho

- Count har change ke baad zero par roka jaata hai, sirf ant mein nahi.
- Crowded matlab `cap` se strictly zyada.

> **Note:** count lagbhag 7 * 10^13 tak jaata hai, isliye `long` chahiye.

## Hal tak pahuncho

### Example 1: zero se neeche girna

`cap = 6` aur changes `-3 5 -1 4` lo. Count 0, 5, 4, 8 hota hai. Change 4 par 8 hai jo 6 se zyada hai, aur ab tak ka sabse bada count bhi 8 hai. Seedha sum -3, 2, 1, 5 deta aur kabhi crowd report nahi karta.

**Kyun ye example?** din ki shuruaat ka ek clamp uske baad ka har count badal deta hai.

### Brute force

Har position ke liye `IntStream.rangeClosed(0, i)` chalao aur shuru se changes reduce karo. Code chhota dikhta hai, par 70000 positions ka kharcha lagbhag 2.4 billion steps hai.

### Optimal

Change `i` ke baad ka count sirf pichhle count se banta hai, to use ek variable mein rakho. Sabse bada count doosre mein rakho. Jodo, `Math.max(0, ...)` se clamp karo, sabse bada update karo, aur count `cap` paar karte hi `return` karo. Java 17 mein stream ye state le jaakar saath mein jaldi rukne ka saaf tareeka nahi deta, isliye loop behtar tool hai. Ek pass kaafi hai.

## Code likho

Input padho, `firstCrowded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf final answer ko clamp karna, ya count ko `int` mein rakhna.

**Running state ke saath jaldi rukna ho to loop likho.**
