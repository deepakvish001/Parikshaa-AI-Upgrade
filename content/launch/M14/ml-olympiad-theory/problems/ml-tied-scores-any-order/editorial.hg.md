## Samasya

**Har tie group ke andar order random ho to average precision ka exact mean aur standard deviation nikalo.**

```text
Input   Output
2       91.666666667 8.333333333
2       0.000000000 0.000000000
1 2
1 1
1
2
0
```

Case 1 mein sirf aakhri do places khuli hain, isliye do orders hain, AP 100 aur 83.33: mean 91.67 aur spread 8.33.

## Samasya samjho

- Groups sabse achhe score se shuru hote hain, aur sirf group ke andar ka order random hai.
- Har hit apni place ki precision jodta hai.
- Spread mein orders ki ginti se divide karte hain, ek kam se nahi.

> **Note:** Do models ka farq is spread se kam ho to farq sirf sorting routine ka ho sakta hai. Mote scores (8-bit models, chhote trees) se ties aam hain.

## Hal tak pahuncho

### Example 1: teen players, ek hit

Hit place 1, 2 ya 3 par 1/3 chance se hai, isliye AP 100, 50 ya 33.33 hai. Mean 61.11, variance (38.89^2 + 11.11^2 + 27.78^2) / 3 = 802.5, aur spread 28.33.

**Kyun ye example?** Mean bhi sabse achhe aur sabse bure ka beech nahi hai, jo 66.67 hai.

### Brute force

Hits rakhne ke saare tareeke likho. Bees players aur das hits par hi 184,756 tareeke hain.

### Optimal

Linearity se mean places par sum hai. Group ki place `i` par r/g chance se hit hai; tab usse pehle average mein `(i-1)(r-1)/(g-1)` hits hain, plus wo khud aur pehle ke groups ke hits. Variance ke liye groups independent hain. Group ke andar hits wali do places i < j lo, pehle se pehle `A` hits aur beech mein `B`. A, A² aur AB ke means bina wapas rakhe draw karne se milte hain. Product ka mean `P(i) + j Q(i)` hai, isliye P/place aur Q/place ke running sums ek pass mein saare pairs nipta dete hain.

## Code likho

Input padho, `tied_precision` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Places ko independent maan lena. Hits bante hue hain: yahan ek hai to wahan ek kam.

**Means hamesha judte hain; variances sirf un groups ke beech judte hain jo ek doosre se baat nahi karte.**
