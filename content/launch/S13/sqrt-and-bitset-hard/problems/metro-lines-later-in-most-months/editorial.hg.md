## Samasya

**Har line ke liye un lines ko gino jinki deri kam se kam `t` mahino me zyada thi.**

```text
Input      Output
3 3 2      2
5 20 11    1
9 30 7     0
14 10 40
```

Teen me se do mahine chahiye. Line 1 dono ke khilaf ye kar leti hai, line 2 sirf line 3 ke khilaf, line 3 kisi ke nahi.

## Samasya samjho

- Sirf strictly kam deri gini jaati hai.
- Ek pair me dono ek doosre ko hara sakti hain, ya koi nahi.
- Har mahina ek alag list hai.

> **Note:** Sorted points wali aam tarkeebein yahan nahi chalti: 7 mahino me achhe mahine chunne ke tareeke bahut zyada hain.

## Hal tak pahuncho

### Example 1: slices me ek counter

`t = 5` aur `m = 7` lo. Har column 8 - 5 = 3 se shuru hota hai, binary me 011. Jis column me 5 ones hain wo 3 + 5 = 8 ginta hai, to counter bhar jaata hai aur fours se carry bahar nikalta hai. 4 ones wala column 7 par rukta hai, yaani 111, aur kuch bahar nahi nikalta.

**Kyun ye example?** Shuruaati value "kam se kam t" ko ek carry bit bana deti hai.

### Brute force

Saare pairs ko saare mahino me milao: 20000 · 20000 · 7, yaani 2.8 billion steps.

### Optimal

Ek mahine me lines ko deri se sort karo, sabse badi pehle. Jo lines `x` se zyada late hain wo is kram ka prefix hain, isliye uski bit row ek ek bit se badhti hai. Saari rows ek saath bahut memory lengi, isliye karib hazaar lines (columns) ek baar me lo aur har mahine ki rows ki chhoti table rakho. Har `x` ke liye uski `m` rows ko teen lambe counters `ones`, `twos` aur `fours` me carry se jodo. Jo bahar nikle use ikattha karo aur uske bits gino.

## Code likho

Input padho, `linesBeaten` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:metro-lines-later-in-most-mont-run]]

Time complexity O(n · m · n / 64 + n · m · log n) hai aur extra space O(n · m) hai.

Aam galti: barabar deri ko kram me alag jagah dena.

**Bits gin bhi sakte hain: rows ko carry se jodo, ek baar me 64 counters.**
