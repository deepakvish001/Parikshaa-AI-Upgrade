## Samasya

**Chune hue axes par total ya average banao aur uska slope har us cell ko wapas bhejo jo usme gaya tha.**

```text
Input         Output
1             1 2
2 2 3         6.000000 18.000000
1 2 3 4 5 9   2 1 3
2             2.500000 3.500000 6.000000
sum 0 1       2 2 3
1 10          2.000000 3.000000 4.000000 11.000000 12.000000 13.000000
mean 1 0
2 4 6
```

Doosri row ke total ka seed 10 cells 4, 5, 9 tak poora pahunchta hai; aakhri column ke average ka seed 6, 3 ke do hisson mein bant jaata hai.

## Samasya samjho

- `axis` mein kai axes ho sakte hain, kisi bhi kram mein, aur negative bhi.
- `keepdims` true ho ya false, wapas wahi slope aata hai; sirf result ki shape alag hoti hai.
- Kai requests ke hisse ek hi page mein judte hain.

> **Note:** Ye broadcast ko undo karne wala sawaal hi hai, aaine mein dekha hua. Aage copy karna matlab wapas jodna, aur aage jodna matlab wapas copy karna.

## Hal tak pahuncho

### Example 1: pots ki do shelves

Shelf by pot wajan ka page `[[2, 4], [1, 3]]` hai. Har shelf ka average 3 aur 2 hai, shape `(2,)`. Seed `[10, 40]` hai. `(2, 1)` ki tarah dekho to `[[10], [40]]`, uska aadha `[[5], [20]]`, aur page par copy `[[5, 5], [20, 20]]`. Naye axis ke bina NumPy `[5, 20]` ko row ki tarah copy karke `[[5, 20], [5, 20]]` de deta, bina kisi warning ke.

**Kyun ye example?** Page square hai, isliye galat tareeka koi error nahi deta aur sirf numbers mein dikhta hai.

### Brute force

Har cell ki jagah se uska group nikalo, groups gino, aur seed baanto. Ye 60,000 cells aur 4 axes tak ka Python loop hai, 5 requests mein se har ek ke liye.

### Optimal

Axes rakhte hue sum nikalo; wapas jaate waqt wahi shape chahiye. Group ka size page ke size ko result ke size se divide karne par milta hai. Push mein slope ko rakhi hui shape do, mean ho to group ke size se divide karo, aur `x.slope` mein jodo; NumPy use size 1 wale axes par copy kar deta hai.

## Code likho

Input padho, `squeeze` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * N) hai aur extra space O(N) hai.

Aam galti: Mean ke slope ko poore page ke size se divide karna. Har row ke average ke liye group ek row hai.

**Total apna slope poora aage deta hai, average use barabar hisson mein deta hai.**
