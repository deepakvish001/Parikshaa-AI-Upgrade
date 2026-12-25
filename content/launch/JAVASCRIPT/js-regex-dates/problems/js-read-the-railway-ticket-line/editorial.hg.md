## Samasya

**Ek function ticket line ko check karke uske paanch hisse naam se kaise de?**

```text
Input                   Output
3                       12951 B3 41 NDLS BCT
12951 B3-41 NDLS>BCT    INVALID
1295 B3-41 NDLS>BCT     22436 C12 7 BSB NDLS
22436 C12-07 BSB>NDLS
```

Pehli line ka har hissa fit hota hai. Doosri ka train number 4 digits ka hai, isliye poori line reject. Teesri sahi hai, aur uska seat text `07` number 7 ban jaata hai.

## Samasya samjho

- Poori line fit honi chahiye; lambe text ke andar chhupa ticket galat hai.
- Har hisse ki apni allowed length hai.

> **Note:** matched group hamesha string hota hai, chahe usme sirf digits hon.

## Hal tak pahuncho

### Example 1: ek extra digit

`123456 A1-2 AB>CD` lo. `^` ke bina pattern doosre character se shuru hokar `23456 A1-2 AB>CD` dhoondh leta hai, jo sahi lagta hai. `^` ke saath match pehle character se shuru hona chahiye, to paanch digits ke baad space chahiye, milta hai `6`, aur match fail. Function `null` return karta hai.

**Kyun ye example?** isse dikhta hai ki anchors bhi check ka hissa hain.

### Brute force

Spaces par todo, phir `-` aur `>` par, phir har tukde ko loops se jaancho. Speed theek hai, par bahut conditions chahiye, aur ek bhooli condition galat line ko pass kar deti hai.

### Optimal

Line ko ek pattern ki tarah likho, hissa dar hissa, lengths ke liye `{5}`, `{1,2}` aur `{2,4}`. Shuru mein `^` aur ant mein `$` lagao. Har hisse ko `(?<name>...)` se naam do, taaki `match.groups.seat` saaf padha jaaye aur brackets ke order par nirbhar na ho. `match` `null` de to `null` return karo; warna object banao aur seat ko `Number` se badlo.

## Code likho

Input padho, `readTicket` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `^` ya `$` chhod dena, jisse wo har line pass ho jaati hai jisme ticket bas andar kahin ho.

**Validate karne ke liye dono ends anchor karo; padhne ke liye groups ko naam do.**
