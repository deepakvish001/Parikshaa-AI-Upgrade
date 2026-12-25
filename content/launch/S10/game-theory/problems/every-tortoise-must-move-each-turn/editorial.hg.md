## Samasya

**Har round me batao kaun aur kitni turns baad jeetta hai, jab har turn par har kachhua chalta hai.**

```text
Input     Output
4 4 3     Asha 1
1 2       Bharat 2
2 3       Bharat 0
3 4
1 4
2 1 3
1 2
3 1 2 4
```

Kyaari 4, 3, 2, 1 ki turns 0, 1, 2 aur 1 hain. Har round apni kyaariyon ka sabse chhota number leta hai.

## Samasya samjho

- Ek turn me saare kachhue chalte hain, ek nahi.
- Ek atka kachhua round khatam kar deta hai.
- Jeetne wala jaldi karta hai aur haarne wala der.

> **Note:** Raaston me cycle nahi, to har round khatam hota hai.

## Hal tak pahuncho

### Example 1: ek do-mooha

Kyaari 1 se 2 aur 3 ko raasta ho, aur 2 se 3 ko. Kyaari 3 ki value 0 hai. Kyaari 2 se 3 par jaate hain, value 1. Kyaari 1 se 3 par ja sakte hain, jo even value hai, to 1 turn. Kachhue 1 aur 2 par hon to round 1 turn chalta hai aur Asha jeetti hai.

**Kyun ye example?** Isse dikhta hai ki jeetne wala chhota raasta chunta hai, kyaari 2 wala lamba nahi.

### Brute force

Saare kachhuon ki positions saath me search karo, jo n ki power k jaisa badhta hai.

### Optimal

Pehle ek kachhua socho. Bina raaste wali kyaari ki value 0. Agar koi move even value par jaati hai, to khiladi jeetta hai aur 1 plus sabse chhoti even value leta hai. Warna har move odd value par jaati hai, wo haarta hai aur 1 plus sabse badi leta hai. Ye ulte topological order me nikaalo. Kai kachhuon me, sabse chhoti value wale kachhue par jeetne wala apni chaal chalta rehta hai aur baaki ke atakne se pehle wahin khatam kar sakta hai. To round minimum value tak chalta hai, aur odd matlab Asha.

## Code likho

Input padho, `judgeRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-tortoise-must-move-each-run]]

Time complexity O(n + m + sum of k) hai aur extra space O(n + m) hai.

Aam galti: Grundy values ka XOR lena, jo doosre game ka jawab hai.

**Jab saare hisse saath chalte hain, to sabse tez hissa faisla karta hai.**
