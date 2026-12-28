## Samasya

**Har reading par ek slope do: row ke andar dono padosiyon se, aur siron par teen readings se guzarne wale curve se.**

```text
Input                 Output
2                     0.000000 1.000000 2.000000 3.000000
4 2.00                14.000000 2.000000 -10.000000
0.00 1.00 4.00 9.00
3 0.50
1.00 5.00 3.00
```

Heights 0, 1, 4, 9 aur gap 2 se andar ke slopes (4 - 0) / 4 = 1 aur (9 - 1) / 4 = 2 hain. Pehli teen readings ka curve shuru mein sapaat hai, aur ant mein slope 3 hai.

## Samasya samjho

- Jitni readings hain utne hi slopes hain.
- Pehle wali reading se baad wali reading tak `2h` hota hai.
- Teen hi readings hon to dono sire wahi teen use karte hain.

> **Note:** Ek padosi tak ki line us hisse ke beech ka slope deti hai. Isi liye wo sire wali reading par chookti hai, agle hisse tak ke badlaav ka lagbhag aadha.

## Hal tak pahuncho

### Example 1: teen heights

Heights 2, 3, 6 aur gap 1. Hisson ke slopes 1 aur 3 hain. Andar slope (6 - 2) / 2 = 2 hai. Shuru mein aadha badlaav peeche jao: 1 - 1 = 0. Ant mein aadha badlaav aage jao: 3 + 1 = 4.

**Kyun ye example?** Heights 2 plus x ka square hain, jiske slopes 0, 1 aur 2 par 0, 2 aur 4 hain, isliye teeno ki jaanch ho sakti hai.

### Brute force

Har reading ke liye uski teen readings se guzarta curve $A x^2 + B x + C$ nikaalo aur uska slope $2 A x + B$ lo. Ek reading mein kuch hi steps lagte hain. Row ke andar isse wahi milta hai jo padosiyon ki line se.

### Optimal

Andar, row mein se do jagah khiski hui row ghatao aur `2h` se divide karo. Shuru mein `s1 - (s2 - s1) / 2`, jahan `s1 = (y1 - y0) / h` aur `s2 = (y2 - y1) / h`, ye ban jaata hai: `(-3 y0 + 4 y1 - y2) / (2h)`. Aakhri reading uski ulti copy hai, saare signs badal kar.

## Code likho

Input padho, `reading_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Andar ke farq ko `h` se divide karna. Dono padosi do gap door hain, isliye har slope double nikalta hai.

**Dono taraf reading ho to dono lo, aur na ho to teen readings lo.**
