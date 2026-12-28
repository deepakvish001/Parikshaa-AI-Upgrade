## Samasya

**Har photo ko `k` numbers mein badlo aur wapas lao, kya khoya wo naapo aur bache hue numbers gino.**

```text
Input       Output
1           3.000000 1.000000 4.000000
2 3 1       1.000000 1.000000 2.000000
3 1 4       0.000000 3.000000
1 4 2       -2
1 1 2
1
0
1
0.5 0 0.5
```

Photo 1 theek us ek direction mein hai jo code rakh sakta hai, isliye waisi hi lautti hai; photo 2 aisi direction mein alag hai jo code nahi rakh sakta.

## Samasya samjho

- Pehla array wapas bani hui photos hain, codes nahi.
- Har photo ka ek error hai, uske pixels par mean.
- Negative bachat ka matlab hai ki photos itni kam hain ki decoder ka kharch nahi nikalta.

> **Note:** Beech ka hissa patla hai, isliye is jodi ko chunna padta hai ki kya rakhe. Is patle beech ko bottleneck kehte hain.

## Hal tak pahuncho

### Example 1: do pixels ki photo

Photo 5, 3 hai aur average 1, 1. Farq 4, 2 hai. Encoder ke weights 0.5, 0.5 se code 3 banta hai. Decoder ke weights 1, 1 se 3, 3 milta hai, aur average jodkar 4, 4. Farq ke square 1 aur 1 hain, isliye error 1 hai.

**Kyun ye example?** Code wo rakhta hai jo dono pixels mein common hai aur unka aapsi farq kho deta hai, patla beech yahi karta hai.

### Brute force

Dono sums ko photos, code numbers aur pixels ke loops mein likho. Jawab sahi hai, par Python mein har sum `n * d * k` dheeme steps leta hai, sabse bade size par kareeb 2.5 million.

### Optimal

Har row se ek saath `m` ghatao, `E` se multiply karke saare codes pao, `D` se multiply karo aur `m` jodo. Axis 1 par farq ke square ka mean har photo ka ek error deta hai. Bachat `n * d` minus `n * k + k * d + d` hai.

## Code likho

Input padho, `squeeze_and_rebuild` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d * k) hai aur extra space O(n * (d + k)) hai.

Aam galti: Average wapas jodna bhool jaana. Tab dobara bani photo ka pattern sahi hota hai par brightness galat.

**Sameto, kholo, milao: error batata hai ki chand numbers kya nahi rakh paaye.**
