## Samasya

**Live files ka total size aur `k` sabse bhaari labels batao.**

```text
Input          Output
4 2            60
7 50 hr        pay 50
8 30 pay,tax   tax 30
7 20 pay
9 10 -
```

File 7 do baar save hui, to `hr` wala purana 50 khatam. Live files ka jod 60 hai, `pay` me 50 aur `tax` me 30.

## Samasya samjho

- Kisi `id` ka baad wala record poore purane record ko replace karta hai.
- Size `0` file ko hata deta hai.
- Total me har file ek baar, par label me har wo file jispar wo label hai.

> **Note:** Kaam do hisson me hai: pehle live files nikalo, phir label se group karo.

## Hal tak pahuncho

### Example 1: ek file jo ek label se doosre me jaati hai

File 2 ko size 8 se `a` me save karo, phir file 3 ko size 5 se `b` me, phir file 2 ko size 4 se `b` me. File 2 ab `b` me 4 ki hai. Total 9 aur `b` me 9. `a` khali hai, print nahi hota.

**Kyun ye example?** Isse dikhta hai ki purane label se file hatni chahiye, jo padhte hue jodne wala program nahi karta.

### Brute force

Har record ke liye aage ke records me wahi id dhoondo. 20000 records par ye karib 2 × 10^8 comparisons hain, Python me bahut slow.

### Optimal

`id` se uske latest record ke index ka map rakho. Phir map par ek baar chalo: size 0 chhodo, total me jodo, aur har label me size aur ek file jodo. Labels ko bade size se chhote, phir files ki ginti, phir naam se sort karo, aur pehle `k` print karo.

## Code likho

Input padho, `heaviestLabels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-drive-heaviest-labels-run]]

Time complexity O(n + L log L), L is the number of different labels hai aur extra space O(n) hai.

Aam galti: log padhte hue size jodna, aur phir purane labels se purana size ghatana bhool jaana.

**Pehle tay karo kya zinda hai, phir jodo.**
