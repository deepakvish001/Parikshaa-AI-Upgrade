## Samasya

**Laaparwahi se type hui naamon ki list ko ek saaf line mein kaise badlein?**

```text
Input                         Output
2                             Rohit > Gill > Virat Kohli | last: Virat Kohli
Rohit,  Gill ,Virat   Kohli   NONE
 , ,
```

Pehle note ke tukde hain `Rohit`, spaces wala `Gill` aur andar teen spaces wala `Virat Kohli`; saaf karke inhe ` > ` se joda jaata hai.

## Samasya samjho

- Commas players ko alag karte hain, spaces ek naam ke words ko.
- Sirf spaces wala tukda player nahi hai.

> **Note:** pehle saaf karo, phir tay karo ki naam khaali hai ya nahi.

## Hal tak pahuncho

### Example 1: beech mein gap wala note

Note ` Jadeja ,, Ashwin  R ` lo. Commas par split karne se teen tukde milte hain; beech wala khaali hai. Har ek ko spaces par kaat kar khaali strings hata do, milta hai `Jadeja`, ek khaali naam aur `Ashwin R`. Khaali naam hat jaata hai. Result hai `Jadeja > Ashwin R | last: Ashwin R`.

**Kyun ye example?** isme siron par spaces, andar double space aur ek khaali tukda hai.

### Brute force

Note par ek baar chalo. Word ek ek letter se banao, space par use current naam mein jodo, aur comma par naam band karo. Chalta hai, par aakhri word aur aakhri naam ka alag dhyaan rakhna padta hai.

### Optimal

`split(",")` tukde deta hai. Har tukde ko ek space par split karo, khaali strings filter karo aur words ko ek space se jodo. Phir khaali naam filter karo. `join(" > ")` teer sirf naamon ke beech lagata hai, aur `at(-1)` bina length ke aakhri element padhta hai.

## Code likho

Input padho, `battingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: har naam par sirf `trim()` lagana, jisse `Virat  Kohli` ke andar ka double space reh jaata hai.

**Split karo, tukde saaf karo, filter karo, join karo.**
