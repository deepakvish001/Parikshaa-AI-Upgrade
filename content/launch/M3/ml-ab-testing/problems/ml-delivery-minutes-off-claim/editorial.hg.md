## Samasya

**Batao ki naapi hui deliveries ka mean claim se kitna door hai, aur sirf kismat kitni baar itna door jaati.**

```text
Input                        Output
2                            2.000000000 0.045500264
9 29 6                       -1.000000000 0.317310508
31 40 28 35 33 30 37 29 34
4 30 5
26 29 27 28
```

Mean 33 hai, 29 se 4 minutes upar. 9 deliveries ke saath ek kadam 2 minutes ka hai, isliye z 2 hai aur 2 ke bahar dono tails mein 4.55 percent hai.

## Samasya samjho

- `z` ki koi unit nahi: wo mean ke apne failaav ke kadam ginta hai.
- `p` 1 ke paas ho to data claim se achha mel khaata hai; 0 ke paas ho to nahi.
- Chhota `p` ye nahi batata ki farq kitna bada ya kitna zaroori hai.

> **Note:** P-value "claim sach hai" se shuru hoti hai. Wo claim ke sach hone ka chance nahi hai.

## Hal tak pahuncho

### Example 1: ek tiffin service

Claim 40 hai, sigma 8, aur chaar times 50, 46, 44, 52 hain. Unka mean 48 hai. Ek kadam 8 / 2 = 4 hai, isliye z = 8 / 4 = 2. Yahi mean 16 deliveries se aata to kadam 2 hota aur z = 4.

**Kyun ye example?** Farq 8 minutes hi raha aur sirf deliveries ki ginti badli, isliye dikhta hai ki root n kyun zaroori hai.

### Brute force

Claim se doori ek ek karke jodo aur us total ke failaav se divide karo. Number wahi hai aur ek hi pass lagta hai; bas seedha loop NumPy se dheema hai.

### Optimal

Mean ka failaav root n ke saath ghatta hai, kyunki zyada aur kam times ek doosre ko kaat dete hain. Isliye farq ko sigma bata root n se divide karo. Phir z bina sign ke lo, kyunki claim se bahut neeche ka mean utna hi ajeeb hai jitna bahut upar ka, aur ek call mein dono tails padho.

## Code likho

Input padho, `off_claim` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Sirf sigma se divide karna. Isse 400 deliveries ka mean ek akeli delivery ki tarah dekha jaata hai, aur asli deri chhup jaati hai.

**Pehle poochho ki kismat se mean kitna hilta hai, tabhi farq ko bada kaho.**
