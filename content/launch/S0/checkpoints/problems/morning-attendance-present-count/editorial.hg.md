## Samasya

**Print karo ki aaj class ke kitne students present hain.**

```text
Input    Output
40 3 2   Present: 35
```

List me 40 students hain. 3 ladke aur 2 ladkiyan absent hain, to 5 nahi aaye aur 35 room me hain.

## Samasya samjho

- `total` list ke har student ko ginta hai.
- `boys` aur `girls` sirf absent wale ginte hain.
- Jawab `Present: ` shabd ke baad print hota hai.

> **Note:** Dono absent group milkar list se zyada nahi hote, isliye jawab kabhi negative nahi hota.

## Hal tak pahuncho

### Example 1: ek chhoti class

20 ki class lo jisme 4 ladke aur 1 ladki absent hai. Pehle 4 ladke hatao, 16 bache. Phir 1 ladki hatao, 15 bache. Program label aur phir 15 print karta hai.

**Kyun ye example?** Dono group zero nahi hain aur alag hain, isliye sign ki galti se jawab badal jaata hai.

### Brute force

Tum ek ek absent student ko kaat sakte ho. Ye chalta hai, par jitne absent utne steps lagte hain, jabki ek subtraction kaafi hai.

### Optimal

Har absent student ko ek baar hatana hai. To `total` me se `boys` aur phir `girls` ghatao, `present` me rakho, aur text aur number ek line me print karo.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:morning-attendance-present-cou-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `total - (boys - girls)` likhna, jo ladkiyon ko wapas jod deta hai.

**Har group ko ek baar ghatao, aur label bilkul waisa hi likho.**
