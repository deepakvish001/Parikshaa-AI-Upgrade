## Samasya

**Har jagah aur raste ke liye trip ke points plus pahunchne wali jagah ki discounted keemat ka average lo.**

```text
Input                  Output
1                      4.000000 5.500000
3 2 0.5000             8.000000 1.250000
0 0 1                  0.000000 0.000000
4.00 10.00 0.00
0.0000 1.0000 0.0000
0.5000 0.5000 0.0000
0.0000 0.0000 1.0000
0.2500 0.7500 0.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
0 -1 0
2 2 0
0 0 8
-3 -3 0
0 0 0
0 0 0
```

Jagah 0 ka rasta 0 hamesha jagah 1 par jaata hai, jo wahan 10 ki hai aur abhi 5 ki; trip mein 1 katta hai, isliye 4 bachta hai.

## Samasya samjho

- Reward is par depend karta hai ki robot kahan pahuncha, isliye wo average ke andar hai.
- Home jagah pahunchne par 0 ki hai, par wahan tak ki trip ke points phir bhi milte hain.
- Home jagah ki row 0 hai kyunki wahan robot koi choice nahi karta.

> **Note:** Robot asal mein `Q` table dekh kar chalta hai: apni row ki sabse badi entry wala rasta leta hai. Akeli `V` ye nahi batati ki kaunsa rasta lena hai.

## Hal tak pahuncho

### Example 1: bheed wala rasta

Ek rasta 0.8 chance se stage par pahunchta hai (reward 5, keemat 10) aur 0.2 se bheed mein (reward -10, keemat 0). Discount 0.5 ke saath: 0.8 × (5 + 5) + 0.2 × (-10 + 0) = 8 - 2 = 6.

**Kyun ye example?** Sirf sabse likely jagah dekho to 10 aata; kabhi kabhi ki takkar 4 points kaat leti hai.

### Brute force

Jagah, rasta aur pahunchne wali jagah par teen loops. Steps utne hi hain, par har step dheemi Python mein chalta hai.

### Optimal

`V` ki copy banao jismein home jagahon par 0 ho. `R` ke aakhri axis par pahunchne wali jagah hai, isliye discounted copy broadcasting se usmein jud jaati hai. `P` se guna karo, jiski shape wahi hai, aur aakhri axis par sum lo. Ab har jagah aur raste ke liye ek number bacha. Phir home ki rows 0 kar do.

## Code likho

Input padho, `look_ahead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * A * S) hai aur extra space O(S * A * S) hai.

Aam galti: Seedha `V` mein hi 0 likh dena. Jisne function ko call kiya use apni table aage bhi chahiye, aur agli call ko badli hui table milegi.

**Pahunchne wali jagahon par reward plus discounted keemat ka average lo, aur home ke baad kuch mat milne do.**
