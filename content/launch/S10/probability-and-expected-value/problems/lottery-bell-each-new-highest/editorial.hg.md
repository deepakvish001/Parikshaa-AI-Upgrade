## Samasya

**Ghanti bajne ki expected ginti nikalo, modulo 998244353.**

```text
Input   Output
3       831870296
3 1 2
```

Numbers 3, 1, 2 me 3 par ghanti hamesha bajti hai, 2 par tab jab wo 3 se pehle aaye, aur 1 par tab jab wo dono se pehle aaye: 1 + 1/2 + 1/3 = 11/6.

## Samasya samjho

- Ghanti ke liye number pehle wale sabse strictly bada hona chahiye.
- Isliye har alag number par zyada se zyada ek baar ghanti bajti hai.
- Saare orders equally likely hain.

> **Note:** Kisi ginti ki expected value uske hisson ke chances ka jod hoti hai, chahe hisse ek doosre par depend karein.

## Hal tak pahuncho

### Example 1: repeat hota sabse bada number

Numbers 6, 6, 4, 4, 1 lo. 6 par ghanti hamesha bajti hai: 6 ya bade 2 tickets me 2. 4 par chance 2/4, aur 1 par chance 1/5. Jod 17/10 hai.

**Kyun ye example?** Isse dikhta hai ki number ki copies uske pehle aane ka chance badhati hain.

### Brute force

Saare orders try karo. 100000 tickets ke orders itne zyada hain ki shuru bhi nahi kar sakte.

### Optimal

Poochho ki number `v` par ghanti kab bajti hai. Sirf `v` ya usse bade tickets matter karte hain. Unme pehla ticket `v` hona chahiye. Sabke pehle aane ka chance barabar hai, to chance hai `v` ki ginti divided by `v` ya bade ki ginti. Bade se chhote sort karo aur har group ka ek fraction modular inverse se jodo.

## Code likho

Input padho, `bellRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-bell-each-new-highest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saare tickets ko alag maan kar 1 + 1/2 + ... + 1/n jodna.

**Ginti ko har value ke ek haan ya na sawaal me todo, phir chances jodo.**
