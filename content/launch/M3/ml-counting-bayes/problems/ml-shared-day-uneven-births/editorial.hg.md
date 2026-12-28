## Samasya

**Har class size ke liye iska chance nikalo ki kam se kam do bachchon ka janm din ek ho, jab dinon ke chance alag alag hain.**

```text
Input     Output
2         0.375000000 0.812500000 0.000000000 1.000000000
3 4       0.500000000 1.000000000
1 1 2
2 3 1 4
3 2
5 0 5
2 3
```

Chances 0.25, 0.25, 0.5 ke saath teen bachche tabhi alag hain jab teeno din use hon. Wo product 0.03125 hai aur 6 orders hain, isliye 0.1875 alag aur 0.8125 saajha hai.

## Samasya samjho

- `births` mein ginti hai, isliye pehle unke sum se divide karo.
- Bina janm wala din kabhi use nahi ho sakta.
- Ek hi pass saari sizes ka jawab de sakta hai.

> **Note:** Barabar din match ka sabse kam chance dete hain. Koi bhi farq use badhata hai.

## Hal tak pahuncho

### Example 1: chhota sa kasba

Teen din lo, chances 0.5, 0.3, 0.2, aur do bachche. Pehle din ke baad: a[1] = 0.5, a[2] = 0. Doosre ke baad: a[2] = 2 · 0.3 · 0.5 = 0.3, a[1] = 0.8. Teesre ke baad: a[2] = 0.3 + 2 · 0.2 · 0.8 = 0.62. Wo 0.38 = 0.25 + 0.09 + 0.04 se share karte hain.

**Kyun ye example?** Do bachchon ka jawab squares se seedha jaancha ja sakta hai.

### Brute force

Dinon ka har set try karo jise class use kar sakti hai. 40 dinon par hi ye das kharab sets hain.

### Optimal

Bachche ke hisaab se chalna kaam nahi karta, kyunki bachi jagah isi par tiki hai ki kaunse din liye gaye. Din ke hisaab se chalta hai: ek din koi nahi leta ya `k` bachchon mein se ek leta hai, isliye `a[k]` mein `k * p * a[k - 1]` judta hai. Har din ek vector step hai, aur har `a[k]` khud ek chance hai, isliye overflow nahi hota.

## Code likho

Input padho, `shared_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * largest size), one vector step a day hai aur extra space O(largest size) hai.

Aam galti: Do bachchon ke average clash ko barabar dinon wale formula mein daal dena. Do ke liye sahi hai, teen se galat.

**Jab log ek jaise hon aur din nahi, to dinon par chalo.**
