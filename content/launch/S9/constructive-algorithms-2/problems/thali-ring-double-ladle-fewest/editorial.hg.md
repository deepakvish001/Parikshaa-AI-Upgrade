## Samasya

**a ko b banane wali jodi values dhoondho jinka kul absolute sabse kam ho.**

```text
Input     Output
4         YES
5 5 5 5   3 0 -2 0
8 8 3 3
```

x[4] = 0 lene par values 3, 0, −2 aur 0 hain. t ko 0 se hatane par mehnat sirf badhti hai.

## Samasya samjho

- `x[i]` thali `i` aur `i+1` badalta hai, aur `x[n]` thali `n` aur `1`.
- Values negative ho sakti hain.
- Mehnat me sirf size ginta hai, sign nahi.

> **Note:** Thali i ko x[i−1] + x[i] = b[i] − a[i] milta hai, to x[n] tay karte hi sab values tay.

## Hal tak pahuncho

### Example 1: teen thaliyon ka triangle

Teen thaliyon ko 3, 5 aur 4 badhna hai. x[3] = t lo: x[1] = 3 − t, x[2] = 2 + t, x[3] = 2 − t. To t = 2 − t, t = 1, aur values 2, 3, 1.

**Kyun ye example?** Odd gole me value ulte sign ke saath lautti hai, to sirf ek t chalta hai.

### Brute force

Ek badi range ka har integer t aazmao. Range yahan lagbhag 10^13 hai, to namumkin.

### Optimal

d[i] = b[i] − a[i] aur c[i] = d[i] − c[i−1] likho, c[0] = 0. Tab x[i] baari baari c[i] − t ya c[i] + t hai. Odd n me gola band karne se 2t = c[n], jo even hona chahiye. Even n me c[n] = 0 chahiye, aur har t chalta hai. Tab mehnat t se n points tak dooriyon ka jod hai, jo unke median par sabse chhota hai.

## Code likho

Input padho, `ladlePlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thali-ring-double-ladle-fewest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: t = 0 lena kyunki wo valid hai. Wo sabse sasta kam hi hota hai.

**Gole par ek azaad choice construction ko ek number par minimise karna bana deti hai.**
