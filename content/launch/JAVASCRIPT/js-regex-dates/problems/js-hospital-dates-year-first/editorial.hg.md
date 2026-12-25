## Samasya

**Note ki har day/month/year date ko year-month-day kaise likhein aur baaki ko chhod dein?**

```text
Input                                   Output
2                                       Admit 2026-03-05, discharge 2026-11-17.
Admit 5/3/2026, discharge 17/11/2026.   Ward 3/4, bed 12.
Ward 3/4, bed 12.
```

Pehle note mein dono dates match hoti hain, aur har ek apne teen hisson se zeros jodkar banti hai. Doosre note mein ek `/` ke aas paas sirf do numbers hain, isliye kuch match nahi hota.

## Samasya samjho

- Ek digit wale day ya month ko aage `0` milta hai.
- Bagal mein digit ya `/` ho to wo kisi lambi cheez ka hissa hai, date nahi.

> **Note:** string pattern ya `g` ke bina pattern sirf ek jagah badalta hai.

## Hal tak pahuncho

### Example 1: lambe code ke andar date

`7/8/2026 and 41/7/8/2026` lo. Pehli date line ke shuru mein hai aur baad mein space hai, to wo `2026-08-07` banti hai. Code `41/7/8/2026` ke doosre hisse se `7/8/2026` mil sakta tha, par uske theek pehle `/` hai, isliye `(?<![\d/])` mana karta hai. `41/7/8` se shuru karna bhi fail hota hai, kyunki year ko 4 digits chahiye.

**Kyun ye example?** isse dikhta hai ki dono taraf dekhna kyun zaroori hai.

### Brute force

Har position scan karo, digits aur slashes haath se padho aur baaki copy karo. Chalta hai, par digits ginna lamba kaam hai.

### Optimal

Day, month aur year ko teen groups se capture karo. Lookbehind `(?<![\d/])` aur lookahead `(?![\d/])` padosiyon ko bina liye jaanchte hain, to wo replace nahi hote, aur ek space wali do dates dono match hoti hain. `g` flag poori line par replacement dohrata hai. Replacement function ko groups milte hain, wo day aur month ko `padStart` se do digits ka karta hai aur naye order mein lautata hai.

## Code likho

Input padho, `fixDates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(total length) hai.

Aam galti: `$3-$2-$1` likhna aur bhool jaana ki `5` ko `05` banna hai.

**Jise hilana hai use capture karo, aur jise rehna hai use sirf dekho.**
