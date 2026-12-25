## Samasya

**Har set ke liye doosre set ke saath best weighted union aur use paane walon ki ginti batao.**

```text
Input     Output
4 2       8 2
5 3       8 1
1 2 2 0   8 1
          5 1
```

Satellite 1 ko sirf band 1 mil sakta hai, worth 3, aur wo do satellites ke paas hai, to 8 aur 2 print hota hai.

## Samasya samjho

- Score `a_i` ka worth aur `a_j` ke un bands ka worth hai jo `a_i` me nahi.
- Ginti satellites ki hai, alag sets ki nahi.
- Har satellite ka kam se kam ek partner hai.

> **Note:** `C` un bands ka set lo jo satellite `i` ke paas nahi. Hume saare j me worth(a_j ∩ C) ka maximum aur uska count chaahiye.

## Hal tak pahuncho

### Example 1: same best ke do raaste

Bands ke worth 2, 1 aur 1 hain. Khaali satellite ko set 1 (worth 2) aur set 6 (worth 1 + 1 = 2) wale partners dikhte hain. Dono 2 tak pahunchte hain, to dono gine jaate hain, halaanki koi doosre ko contain nahi karta.

**Kyun ye example?** Sirf best cover set dhoondh kar uske supersets ginne se ye chhootega ya do baar ginega.

### Brute force

Har satellite ke liye saare partners try karo. Ye 1.6 billion pairs hain.

### Optimal

Har index ke liye pair (best, count) rakho, shuru me (0, us set wale satellites). Bits ek ek karke lo. Step se pehle index ka bit `b` satellite ka bit hai; baad me wo query ka bit hai. Band na chaahne wali query dono halves bina badle milati hai. Chaahne wali query band wale half me `w_b` jod kar milati hai. Milane me bada value rakhte hain aur barabari par counts jodte hain. Koi satellite kisi index me do baar nahi aata, to counts sahi hain. Index `C` padho; best 0 ho to satellite `i` khud gina gaya, 1 ghatao.

## Code likho

Input padho, `partners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:partner-dish-for-every-satelli-run]]

Time complexity O(n + m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: counts ke saath submask maximum lena, jo ek satellite ko kai baar ginta hai.

**Jab har element har query tak ek hi baar pahunche, bit by bit transform chalta hai.**
