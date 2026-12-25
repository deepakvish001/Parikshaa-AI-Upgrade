## Samasya

**Nested choices wale rule se milne wala character batao.**

```text
Input       Output
F?1:T?4:5   4
```

Pehla sensor false hai, to rule ki value `:` ke baad wala hissa hai. Wo hissa `T?4:5` ek true choice hai, to jawab 4 hai.

## Samasya samjho

- Letter tabhi sensor hai jab theek uske baad `?` ho. Warna wo jawab hai.
- Har `:` apne se pehle wale sabse paas ke us `?` ka hai jise abhi `:` nahi mila.
- Value hamesha ek hi character hoti hai.

> **Note:** Daayein se baayein grouping ka matlab hai ki sabse aakhir me likhi choice sabse pehle poori hoti hai.

## Hal tak pahuncho

### Example 1: true branch ke andar choice

`F?T?1:2:7` lo. Aakhir se 7, `:`, 2, `:`, 1, `?` padhte hain. Phir `T` ko top par `?` milta hai aur wo 1 chunta hai. Uske baad `?` aata hai, aur phir `F` doosri side 7 chunta hai.

**Kyun ye example?** Bahar wale `?` ke baad pehla `:` andar ki choice ka hai, to wahan jump karna galat jawab deta hai.

### Brute force

Aakhri `?` dhoondo. Uski dono branches ek ek character hain, to paanch characters ko jawab se badlo. Har step string dobara banata hai, isliye ye quadratic hai.

### Optimal

String ko aakhir se padho aur characters stack par rakho. Top par `?` ho to abhi wala letter sensor hai. `?`, true value, `:` aur false value pop karo, aur chuni hui push karo. Aakhri bacha item jawab hai.

## Code likho

Input padho, `readCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-signal-card-nested-cho-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: branches ko matching wale ke bajaye pehle `:` par kaatna.

**Daayein se group hone wale expressions daayein sire se aasani se solve hote hain.**
