## Samasya

**Bot ko ek hi log par clip wale loss se kai baar sikhao, aur jo pehla epoch purane bot se bahut door khatam ho use wapas lo.**

```text
Input                   Output
1                       2 0.120114
2 1 2 2 2 1.0 0.2 0.5   0.500000 -0.500000
0 -0.693147 1.0 1.0
1 -0.693147 -1.0 1.0
0.0 0.0
```

Ek epoch ke baad dono ratio achhi taraf range se bahar ja chuke hain, isliye doosre epoch mein koi slope nahi aur wo usi K ke saath rakha jaata hai.

## Samasya samjho

- Ratio abhi ke bot ko rakhe hue log chance se milata hai, pichhle epoch ke bot se nahi.
- Baari tabhi roki jaati hai jab aage badhna zyada fayda dikhata ho.
- K kabhi negative nahi hota, kyunki r - 1 kam se kam log r hota hai.

> **Note:** Purane minus naye log chances ka average bhi isi doori ka andaza hai. Chhote log par wo negative aa sakta hai; yahan wala roop nahi.

## Hal tak pahuncho

### Example 1: ek achhi baari jo bahut neeche se shuru hoti hai

A = 2, c = 0.2 aur ratio 0.5 lo. Do hisse 1.0 aur 0.8 * 2 = 1.6 hain. Chhota pehla hai, isliye slope zinda hai aur ratio ko upar dhakelta hai, jabki 0.5 range se bahar hai. Ratio 1.5 ho to hisse 3.0 aur 2.4 hain: ab flat hissa jeetta hai aur baari chup hai.

**Kyun ye example?** Wahi baari do baar range se bahar hai, aur sirf ek baar roki jaati hai.

### Brute force

Features aur chaalon par loop lagakar baari dar baari kaam karo. 5,000 baariyan, 15 epochs aur 48 weights par ye plain Python mein kai million slope updates hain, jabki block mein sirf do matrix products lagte hain.

### Optimal

Block ke liye pehle sabse bada score ghata kar log chances nikaalo, phir ratios. Scores ke hisaab se slope free baari ke liye A * r * (one-hot - chances) hai aur roki hui ke liye 0. Block ki asli lambai se divide karo aur features se guna karo. Epoch ke baad poore log par K nikaalo. Limit se zyada ho to epoch se pehle banayi copy return karo.

## Code likho

Input padho, `careful_training` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs * n * d * A) hai aur extra space O(n + d * A) hai.

Aam galti: Range se bahar ke har ratio ko slope na dena. Tab jo achhi chaal bahut kam ho gayi, wo kabhi wapas nahi aayegi.

**Clip us baari ko chup karta hai jo kaafi kama chuki, aur K poore bot ki rakhwali karta hai.**
