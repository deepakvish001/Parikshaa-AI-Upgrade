## Samasya

**Offers aise accept karo ki har laboratory jitna bheje utna hi paaye, aur paisa minus thakaan sabse zyada ho.**

```text
Input    Output
3 6      8
1 2 1
1 2 6
2 1 5
2 3 4
3 2 1
3 1 1
1 3 -2
```

Offer 1 aur 2 ek adla-badli hai jo 11 deti hai aur 3 me sambhalti hai, to 8 bachta hai. Laboratory 2 aur 3 ki adla-badli 5 deti hai, par uska naya kharch 6 aur 1 hai.

## Samasya samjho

- Accepted offers se loops bante hain, par ek laboratory kai loops me ho sakti hai.
- Negative `w` wala offer bhi kaam ka ho sakta hai, jab wo ek achchha loop band kare.
- Sambhalne ka kharch laboratory ke saare samples par ek saath lagta hai.

> **Note:** Laboratory ka doosra sample `3h` ka hai, pehle se mehenga. Aise badhte steps hi flow model ko sahi banate hain.

## Hal tak pahuncho

### Example 1: ek nuksaan jo loop band karta hai

Teen laboratories lo jinka `h` 1 hai, aur offers 1 se 2 ke 9, 2 se 3 ke 9, aur 3 se 1 ke minus 5. Paise dene wale do accept karo: 18. Laboratory 3 ko ek zyada mila aur laboratory 1 ne ek zyada bheja. Marammat teesra offer 5 me aur teen handling steps 3 me leti hai. Profit 10 hai.

**Kyun ye example?** Nuksaan wala offer best jawab ka hissa hai, to use shuru me hi nahi phenk sakte.

### Brute force

Offers ka har set aazmao. 600 offers me 2 ki power 600 set hain.

### Optimal

`w > 0` wala har offer accept karo. Har laboratory ko lene wale aur bhejne wale node me baanto. Har accepted offer lene wale par ek unit aur bhejne wale par ek khaali jagah chhodta hai. Units khaali jagah tak jaate hain: handling step parallel edges me `h, 3h, 5h, ...` ka hai, naya offer `-w` ka, aur accepted offer wapas karna `w` ka. Koi kharch negative nahi. To potentials wala Dijkstra ek-ek unit ki sabse sasti marammat dhoondhta hai. Marammat hamesha hoti hai, kyunki sab kuch wapas ho sakta hai.

## Code likho

Input padho, `bestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sample-swaps-with-tired-labs-run]]

Time complexity O(m · m log m) hai aur extra space O(n + m) hai.

Aam galti: Edge number `x` ko `h · x · x` ka kharch dena. Edges ka sum utna hona chahiye.

**Jo paisa deta hai sab lo, phir sabse saste flow se balance theek karo.**
