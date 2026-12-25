## Samasya

**Free passengers ki sides aise chuno ki boarding ke dauraan sabse bada tilt chhota se chhota ho.**

```text
Input   Output
?L?     1
```

`?L?` me right, left, left chunne se balances -1, 0, 1 hote hain, to sabse bada tilt 1 hai. Isse kam ho nahi sakta kyunki koi to pehle board karta hi hai.

## Samasya samjho

- Balance left minus right hai.
- Tilt har passenger ke baad gina jaata hai, sirf end me nahi.
- Saare choices poori string jaankar hote hain.

> **Note:** Har free passenger ko halki side par bithana kaafi nahi, kyunki baad me ek hi letter ki lambi run ke liye balance pehle doosri taraf jhuka hona chahiye.

## Hal tak pahuncho

### Example 1: run se pehle free seats

`??RRR` lo. Agar do free passengers ek doosre ko balance karein to tilt 3 tak jaata hai. Agar dono left par baithein to balance 1, 2, 1, 0, -1 hota hai aur sabse bada tilt 2 hai.

**Kyun ye example?** Isse dikhta hai ki shuru ka best choice aage aane wali cheez par depend karta hai.

### Brute force

Har `?` ke liye dono sides try karo aur tilt naapo. Zyada free passengers hon to tareeke baar-baar double hote hain.

### Optimal

Agar limit `D` rakhi ja sakti hai to usse badi limit bhi, isliye `D` par binary search karo. Tay `D` ke liye ab tak possible sabse chhota aur sabse bada balance rakho. Beech ke usi parity wale saare balances bhi possible hote hain. `L` dono ends me 1 jodta hai, `R` 1 ghatata hai, `?` low end ko neeche aur high end ko upar karta hai. Koi end `[-D, D]` se bahar jaaye to use 1 se nahi, 2 se andar lao. Ends cross ho jaayein to `D` chhota hai.

## Code likho

Input padho, `smallestTilt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:aircraft-trim-free-seat-choice-run]]

Time complexity O(n log n) hai aur extra space O(1) hai.

Aam galti: parity dekhe bina ends ko `D` aur `-D` par clamp karna.

**Plus ya minus ek ke steps me possible values ki parity ek rehti hai, isliye ek range kaafi hai.**
