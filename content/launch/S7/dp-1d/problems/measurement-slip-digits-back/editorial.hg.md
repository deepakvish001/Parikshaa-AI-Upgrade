## Samasya

**Digits ko aise numbers me kaatne ke tareeke gino jo sab lo se hi tak hon.**

```text
Input   Output
1 30    5
1213
```

1 se 30 tak slip 1213 paanch tareekon se kat-ti hai. 1|2|1|3 me sab ek digit hain, aur 12, 21, 13 bhi ek tukda ho sakte hain. 121 aur 213 bahut bade hain.

## Samasya samjho

- `s` parchi hai aur kram badal nahi sakta.
- Tukda `0` se shuru nahi ho sakta.
- Ginti modulo `1000000007` me li jaati hai.

> **Note:** Tukda zyada se zyada 10 digits ka ho sakta hai, kyunki hi zyada se zyada 10^9 hai.

## Hal tak pahuncho

### Example 1: beech me zero wali parchi

s = 1203 aur range 1 se 30 lo. ways[0] = 1. `1` ke baad 1 tareeka hai. `12` ke baad 2 tareeke: 1|2 aur 12. `120` ke baad yahan sirf tukda 20 khatam hota hai, to ways[1] = 1. `1203` ke baad tukda 3 se 1 judta hai, aur 03 mana hai. Jawab 1.

**Kyun ye example?** Zero dikhata hai ki tukda usse shuru nahi hota, par 20 jaisa number usse khatam ho sakta hai.

### Brute force

Har pehla tukda try karke baaki gino. Ek-ek wali string me karib 2^n cuts hain, 100000 digits namumkin hain.

### Optimal

Sirf aakhri tukda matter karta hai. Agar wo `s[j..i-1]` hai, to usse pehle ke digits `ways[j]` tareekon se katte hain. Isliye `ways[i]` sahi `j` ka jod hai. `i` se zyada se zyada 10 digits peeche jao. `ways[0] = 1` se shuru karo.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:measurement-slip-digits-back-run]]

Time complexity O(10 n) hai aur extra space O(n) hai.

Aam galti: sirf value check karna aur pehla digit nahi, to 07 bhi 7 gin liya jaata hai.

**Splits ginne ke liye poochho ki aakhri tukda kya tha.**
