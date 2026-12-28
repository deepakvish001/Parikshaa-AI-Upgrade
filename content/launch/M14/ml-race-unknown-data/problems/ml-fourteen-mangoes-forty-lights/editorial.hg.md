## Samasya

**Bas kuch aam kaat kar, light numbers se poore aamon ki mithaas batao, jismein mean galti kudrati spread ke 0.42 se zyada na ho.**

```text
Input                                  Output
1                                      16.3776 11.9177 12.8834 13.4047 12.9213
3 1 6 5 5
4.800 4.967 3.420 6.081 5.311 14.014
4.813 5.436 3.055 6.409 5.183 13.287
4.959 6.963 1.913 7.606 4.897 10.790
4.863 5.955 2.667 6.807 5.111 12.408
4.683 3.372 4.592 4.759 5.623 16.453
4.843 5.434 3.055 6.397 5.247 13.255
4.666 3.503 4.501 4.851 5.608
4.889 6.304 2.434 7.068 5.025
4.848 5.688 2.845 6.618 5.186
4.803 5.372 3.071 6.388 5.220
4.851 5.642 2.852 6.560 5.192
```

Roshni aur mithaas ka ek seedha rishta in saare aamon par chalta hai, aur andaaze uske paas rehte hain.

## Samasya samjho

- Rang kate aamon se zyada hain, isliye bilkul sahi fit hamesha milta hai aur kuch saabit nahi karta.
- Kai rang saath saath chalte hain: milkar wo kuch hi chhupi baatein batate hain.
- Galti ko poore aamon ke spread se compare kiya jaata hai, isliye 1 ka matlab "ek hi number bolne se behtar nahi".

> **Note:** Akele meter ki apni galti se hi R lagbhag 0.2 hota hai, isliye 0.42 asli bar hai par zaalim nahi.

## Hal tak pahuncho

### Example 1: do rang jo lagbhag ek jaise hain

Do scaled rang ek aam ke liye 1.0 aur 1.1 hain, doosre ke liye 1.0 aur 0.9, aur mithaas mean se 2 aur 3 upar hai. Bilkul sahi weights 7.5 aur -5 hain. Squared weights par 1 ki price lagao to wo 1.05 aur 0.93 ban jaate hain, yaani dono rang ek saath judte hain.

**Kyun ye example?** Do rangon ka zara sa farq ulte sign ke do bahut bade weights ban gaya tha.

### Brute force

Rangon ko scale karo aur ek hi price rakho, unki ginti ka dasvaan hissa. Bar isi se paar ho jaata hai, kyunki achhi prices ka daayra chauda hai.

### Optimal

Shrink karne se un dishaon ko kam nuksaan hota hai jinmein aam bahut alag hain, aur wo dishayen lagbhag band ho jaati hain jinmein aam mushkil se alag hain aur jahan shor raaj karta hai. Weights rows ka mishran hain, isliye `n` by `n` system kaafi hai. Har price ke liye leave-one-out galtiyan ek matrix ke diagonal se milti hain, dobara fit kiye bina. Wo price lo jisme unke squares ka sum sabse kam ho.

## Code likho

Input padho, `guess_sweetness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · d + 17 · n^3) hai aur extra space O(n^2) hai.

Aam galti: Price ko kate aamon ki galti se chunna. Wo galti bina kisi price ke sabse kam hoti hai.

**Rows kam hon to pehle chhote weights maango, perfect fit kabhi nahi.**
