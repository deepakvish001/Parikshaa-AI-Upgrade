## Samasya

**Wo pehla din batao jab stickers ki ginti album ki zaroorat tak pahunchti hai.**

```text
Input   Output
10 24   5
```

Aman 10 se shuru karta hai. Din 1 ke baad 11, phir 13, 16, 20 aur din 5 par 25 hote hain. Zaroorat 24 hai, to din 5 pehla sahi din hai.

## Samasya samjho

- `have` wo hai jo gift shuru hone se pehle uske paas hai.
- `need` utne stickers hain jo album leta hai.
- Din `d` ka gift `d` stickers hai.

> **Note:** Jawab 0 bhi ho sakta hai, jab koi din chahiye hi nahi.

## Hal tak pahuncho

### Example 1: ek chhota album

`have = 4` aur `need = 13` lo. Din 1 par 1 milta hai, to 5. Din 2 par 2, to 7. Din 3 par 3, to 10. Din 4 par 4, to 14. Ab 14 kam se kam 13 hai, aur jawab 4 hai.

**Kyun ye example?** Total target ko theek chhue bina aage nikal jaata hai, isliye loop ki condition maayne rakhti hai.

### Brute force

Har mumkin din ke liye saare gift shuru se dobara jodo. Jawab sahi aata hai, par wahi jodna baar-baar hota hai.

### Optimal

Ek chalta hua total rakho jo `have` se shuru ho, aur din ka counter 0 se. Jab tak total `need` se chhota hai, din ko ek badhao aur din ka number total me jodo. Loop khatam hone par din ka counter hi jawab hai. Shuru me hi kaafi ho to loop chalta hi nahi aur 0 print hota hai.

## Code likho

Input padho, `daysNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sticker-album-growing-daily-gi-run]]

Time complexity O(d), d is the answer hai aur extra space O(1) hai.

Aam galti: loop me `<=` lagana, jo zaroorat se ek sticker zyada maangta hai. Pehle se maujood stickers ko bhool jaana doosri galti hai.

**Ek total saath rakho aur kaafi hote hi ruk jao.**
