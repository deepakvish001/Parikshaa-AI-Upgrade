## Samasya

**Lambe tape ki fields ko saat kismon mein kaise baantein aur numbers jodein, bina character tests se dhokha khaaye?**

```text
Input                      Output
560001;-40;NDLS;Mail;S7;   EMPTY 1
                           PIN 1
                           NUMBER 1
                           STATION 1
                           WORD 1
                           CODE 1
                           JUNK 0
                           SUM -40
```

Pehla tape `;` par khatam hota hai, isliye aakhri field khaali hai. `560001` PIN hai aur juda nahi, `-40` number hai, `NDLS` station, `Mail` word aur `S7` code.

## Samasya samjho

- Rules ka order faisla karta hai: PIN number jaisa bhi dikhta hai.
- Kisi bhi sire par `;` ho to ek khaali field banti hai.

> **Note:** `int` rule se zyada dheela hai, kyunki wo `+8` aur `1_000` bhi le leta hai.

## Hal tak pahuncho

### Example 1: mila jula tape

`-7;R2;TO;_` lo. Field `-7` poori digits nahi hai, par ek `-` ke baad hai, isliye NUMBER hai aur -7 jodti hai. `R2` `isupper` pass karti hai, par sab letters nahi hain, to CODE hai. `TO` do capital letters hain, STATION. `_` har test mein fail hai aur JUNK hai.

**Kyun ye example?** do fields jo dikhti hain wo hain nahi.

### Brute force

Tape par ek ek character chalo aur yaad rakho ki current field mein kya hai, phir har `;` par faisla karo. Ye linear aur sahi hai, par Python ke bane hue methods se kahin lamba.

### Optimal

`split(";")` poore tape ko ek hi baar, uski length ke hisaab ke time mein kaatta hai, aur khaali fields bhi rakhta hai. Har field par pehle khaali, phir PIN, phir number jaancho, jahan aage ka ek `-` slice `f[1:]` se chhoda jaata hai. Station ke liye `isalpha` aur `isupper` dono chahiye. Uske baad `isalpha` se words aur `isalnum` se codes.

## Code likho

Input padho, `read_tape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `partition` se pehli field nikaal kar baaki ko variable mein rakhna. Har step baaki ko copy karta hai, isliye chhoti fields wale tape par time quadratic ho jaata hai.

**Ek baar split karo, order mein jaancho, aur jaano ki har `is...` method kya ignore karta hai.**
