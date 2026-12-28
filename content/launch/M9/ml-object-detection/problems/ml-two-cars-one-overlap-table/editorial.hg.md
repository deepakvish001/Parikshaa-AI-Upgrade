## Samasya

**Do tables bharo jinmein ek set ke har box ka doosre set ke har box ke saath overlap score ho.**

```text
Input      Output
1          0.1428571 0.0000000
1 2        -0.0793651 -0.4000000
0 0 4 4
2 2 6 6
8 0 10 4
```

Pehla joda 16 + 16 - 4 = 28 ke union mein se 4 saanjha karta hai. Doosra joda kuch saanjha nahi karta, phir bhi uska GIoU -0.4 hai, kyunki dono ke aas paas ke 40 mein se 16 khaali hain.

## Samasya samjho

- Rows `a` ki hain aur columns `b` ke; table aksar square nahi hoti.
- Jo boxes sirf chhoote hain unka saanjha area 0 hai.
- GIoU -1 se thoda upar se, ya area 0 wale boxes ke liye theek -1 se, 1 tak jaata hai.

> **Note:** Farq training mein dikhta hai. Predicted box car se chook jaaye to wo kahin bhi khiske, IoU 0 hi rehta hai, isliye wo nahi bata sakta ki kis taraf jaana behtar hai.

## Hal tak pahuncho

### Example 1: saath khade do scooter

Boxes 0, 0, 2, 2 aur 3, 0, 5, 2. x mein bada start 3 aur chhota end 2 hai, to lambai -1 hai, jo 0 gini jaati hai. Union 8 hai, bahar wala box 5 by 2 = 10. IoU 0 hai aur GIoU 0 - 2 / 10 = -0.2.

**Kyun ye example?** Negative lambai yahan dikhti hai, aur use aage nahi jaana chahiye.

### Brute force

Do loops saare jodon par jaate hain. Formulas wahi hain, par saade Python mein 30,000 jode dheeme hain jab detector ko har photo par inki zaroorat ho.

### Optimal

Har set mein ek axis jodo, taaki shapes `(n, 1, 4)` aur `(1, m, 4)` har jode mein milein. Bade start aur chhote end saanjhi sides dete hain; unhe 0 par roko, phir guna karo. Chhote start aur bade end bahar wala box dete hain. Sirf wahan divide karo jahan neeche ka number positive ho.

## Code likho

Input padho, `overlap_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) hai aur extra space O(n * m) hai.

Aam galti: Do sides ki jagah unke guna ko 0 par rokna. Do negative sides guna hokar positive area dete hain.

**Pehle har side ko 0 par roko, guna baad mein karo.**
