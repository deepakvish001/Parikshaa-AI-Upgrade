## Samasya

**Sirf shape dekhkar batao ki ek axis ke saath sum karne ke baad shape kya hoga.**

```text
Input   Output
3       (4,)
2 0 0   (6,)
6 4     (6,1)
2 1 0
6 4
2 1 1
6 4
```

Shape 6 by 4 hai. Axis 0 ke saath 6 rows ek ban jaati hain, isliye 4 totals bachte hain: `(4,)`.

## Samasya samjho

- Jis axis ka naam liya, wahi jaati hai, wo nahi jo bachti hai.
- `-1` hamesha aakhri axis hai, axis kitni bhi hon.
- `keep` mudi hui axis ki jagah 1 chhodta hai, isliye axis ki ginti nahi badalti.

> **Note:** Mean, sabse badi aur sabse chhoti value bhi axis ko bilkul aise hi modti hain, isliye ye ek niyam sab par chalta hai.

## Hal tak pahuncho

### Example 1: sports day ke points

Points 4 houses, 6 games aur 2 dinon ke hisaab se rakhe hain: `(4, 6, 2)`. Axis -2 se games jodo. Axis 3 hain, isliye -2 matlab axis 1, yaani 6. Bina keepdims ke `(4, 2)` bachta hai, keepdims ke saath `(4, 1, 2)`.

**Kyun ye example?** Mudne wali axis beech mein hai, isliye dikhta hai ki dono taraf ka hissa apne purane kram mein rehta hai.

### Brute force

Shape ke numbers ek ek karke copy karo aur naam wali axis chhod do. Ye pehle se tez hai: shape mein zyada se zyada 6 numbers hain.

### Optimal

Negative axis mein axis ki ginti jodkar use seedhi axis banao. Phir teen tukde jodo: axis se pehle ka sab, axis rakhni ho to 1, aur axis ke baad ka sab. Table kabhi banti hi nahi, isliye ek billion rows par bhi kuch kharch nahi.

## Code likho

Input padho, `shape_after_sum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) hai aur extra space O(d) hai.

Aam galti: Ye sochna ki axis 0 matlab "har row ka ek total". Asal mein ulta hai: rows jud jaati hain, aur har column ka ek total bachta hai.

**Jis axis ka naam lo, wahi axis jaati hai.**
