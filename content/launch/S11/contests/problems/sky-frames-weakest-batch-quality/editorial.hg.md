## Samasya

**Frames ko k batches me aise kaato ki sabse kamzor batch, apna sabse bright frame khone ke baad, jitna ho sake utna strong ho.**

```text
Input         Output
6 2           5
3 8 2 5 4 6
```

Do batches me `3 8 2` se 13 − 8 = 5 aur `5 4 6` se 15 − 6 = 9 milta hai. Dono batches me 6 lana namumkin hai, to jawab 5 hai.

## Samasya samjho

- Har frame use hota hai, aur batches diye hue order ke blocks hain.
- Har batch se theek ek sabse bright frame jaata hai.
- Ek frame wale batch ki value 0 hai.

> **Note:** Extra frames batch ka nuksaan nahi karte: x jodne se total x badhta hai aur maximum zyada se zyada x.

## Hal tak pahuncho

### Example 1: beech me ek tez frame

`4 4 20 4 4` aur do batches lo. Target 4 ke liye pehla batch `4 4` par band hota hai. Phir `20 4` ki quality 4 hai, to band. Aakhri `4` usi me judta hai. Do batches bane, to 4 chalta hai.

**Kyun ye example?** Tez frame apne batch se hat jaata hai aur uski koi madad nahi karta.

### Brute force

k − 1 cuts ki saari jagah try karo. 100000 frames par tareeke astronomically zyada hain.

### Optimal

Agar quality T mil sakti hai to usse chhoti har value bhi, isliye 0 se total bhaag k ke beech T par binary search karo. T test karne ke liye left se right chalo, batch ka total aur maximum rakho, aur jaise hi total − maximum T tak pahunche batch band karo. Jaldi band karne se baad ke batches ko sabse zyada frames milte hain. Bache frames aakhri batch me judte hain aur use ghataate nahi. T tab chalta hai jab kam se kam k batches band hue, kyunki padosi batches merge ho sakte hain.

## Code likho

Input padho, `bestWorstQuality` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sky-frames-weakest-batch-quali-run]]

Time complexity O(n log(sum of a)) hai aur extra space O(n) hai.

Aam galti: naya batch shuru hote waqt maximum reset karna bhool jaana.

**Jab block badhane se nuksaan na ho, to greedy check aur binary search "sabse chhote ko bada karo" hal kar dete hain.**
