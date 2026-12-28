## Samasya

**Flat ke kiraye aur aam kiraye ka farq multipliers mein baanto, unhe badalne ke saare orders ke average se.**

```text
Input     Output
2         200.000000 300.000000
1 2 100   50.000000
1 1       -100.000000
2 3
2 1 50
2
3
0
```

1, 1 se 2, 3 tak, base 100 ke saath, pehli wajah 100 ya 300 jodti hai aur doosri 200 ya 400, isliye shares 200 aur 300 hain.

## Samasya samjho

- Ek row ke shares ka jod uska farq hai, sign chahe jo ho.
- Jo wajah nahi badalti uska share 0 hai.
- `usual` mein 0 ho to koi wajah sirf kuch orders mein maayne rakh sakti hai.

> **Note:** Yahi ek baantne ka rule hai jo poora farq baantta hai, barabar wajahon ko barabar maanta hai aur kabhi na badalne wali wajah ko kuch nahi deta, jab use models ke jod par bhi judna ho.

## Hal tak pahuncho

### Example 1: teen barabar wajah

Base 80, usual 1 1 1, flat 2 2 2. Symmetry se har share (640 - 80) / 3 = 186.67 hai. Area se: change 1 guna (1 + s)² ka 0 se 1 tak area, jo 7 / 3 hai, guna 80: phir 186.67.

**Kyun ye example?** Orders se aur area se ek hi number aata hai.

### Brute force

Wajahon ke har us set ko dekho jo j se pehle aa sakta hai. 60 wajahon par 10^17 se zyada sets hain.

### Optimal

Har parchi ko random pal do. Parchi j pal s par aaye to baaki har ek s chance se aa chuki hai, independent, isliye product ka average averages ka product hai: har factor `usual` + s · change hai. s par integrate karo. Andar ka polynomial degree n - 1 ka hai, aur q Gauss points degree 2q - 1 tak exact hain, isliye n // 2 + 1 kaafi hain. Baayein aur daayein se products har j ke liye ek ko chhod kar sab factors saath mein dete hain.

## Code likho

Input padho, `share_the_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f · n^2) hai aur extra space O(f · n^2) hai.

Aam galti: Poore product ko factor j se divide karna. Factor kisi pal 0 ho sakta hai, aur 0 ke paas division digits kho deta hai.

**Random order bas random palon ka set hai, aur pal ek doosre se independent hote hain.**
