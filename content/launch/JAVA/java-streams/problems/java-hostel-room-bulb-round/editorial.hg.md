## Samasya

**`a` se `b` tak `k` se divide hone waale rooms kitne hain, unka sum kya hai aur sabse chhota kaunsa hai?**

```text
Input       Output
2           2 212 104
101 110 4   0 0 -1
5 7 10
```

101 se 110 mein sirf 104 aur 108 4 se divide hote hain. 5 se 7 mein kuch bhi 10 se divide nahi hota, isliye line `0 0 -1` hai.

## Samasya samjho

- `a` aur `b` dono corridor mein hain.
- Sum lagbhag 500 arab tak jaa sakta hai, `int` se bahut zyada.

> **Note:** kisi corridor mein ek bhi matching room na ho, ye ho sakta hai.

## Hal tak pahuncho

### Example 1: teen rooms

`a = 9`, `b = 15`, `k = 3` lo. `rangeClosed` 9, 10, 11, 12, 13, 14, 15 deta hai. Filter 9, 12, 15 rakhta hai. Count 3, sum 36 aur pehla 9.

**Kyun ye example?** dono ends multiples hain, to ek bhi chhootta to turant dikhta.

### Brute force

`a` se `b` tak `for` loop, ek `long` sum, ek counter aur pehle hit ke liye ek variable. Bees corridors, har ek das lakh rooms, do karod steps hain, jo kaafi tez hai.

### Optimal

`IntStream.rangeClosed(a, b)` numbers ek ek karke banata hai, isliye koi list store nahi hoti. `filter` `k` ke multiples rakhta hai. Har aakhri step, `count`, `sum` ya `findFirst`, stream ko khatam kar deta hai, isliye ek chhota helper har baar nayi banata hai. `asLongStream()` jodne se pehle values ko `long` banata hai. `findFirst` `OptionalInt` deta hai, aur `orElse(-1)` khali case sambhalta hai.

## Code likho

Input padho, `bulbRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (b - a)) hai aur extra space O(1) hai.

Aam galti: `range` use karna, jo room `b` chhod deta hai, ya `IntStream` par `sum()` call karke ghooma hua number paana.

**Closed range ko `rangeClosed` chahiye, aur bade total ko `long`.**
