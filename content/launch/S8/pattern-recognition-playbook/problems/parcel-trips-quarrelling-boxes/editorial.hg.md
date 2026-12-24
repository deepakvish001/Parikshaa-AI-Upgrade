## Samasya

**Parcels ko kam se kam trips me baanto taaki koi trip zyada bhaari na ho aur koi bad pair ek trip me na aaye.**

```text
Input    Output
3 10 1   2
4 3 5
1 2
```

Parcels 1 aur 2 saath nahi ja sakte, to ek trip kaafi nahi, aur 1 ke saath 3 aur phir 2 se 2 trips.

## Samasya samjho

- Trip parcels ka koi bhi group hai jo `W` ke andar ho aur usme bad pair na ho.
- Har parcel theek ek trip me jaata hai.
- Bad pair list me do baar aa sakta hai.

> **Note:** Kai parcels ka wazan 2^31 se upar ja sakta hai.

## Hal tak pahuncho

### Example 1: greedy kahan phasta hai

`W` = 10 aur wazan 6, 5, 3, 2, 2, 2 lo. Bhaari pehle wala tareeka 6 ke saath 3, phir 5 ke saath 2 aur 2, phir akela 2 rakhta hai: 3 trips. Par 6 + 2 + 2 = 10 aur 5 + 3 + 2 = 10 sirf 2 trips me ho jaate hain. Greedy ne 3 ko 6 ke saath de diya aur aakhri 2 ke liye achhi jagah nahi bachi.

**Kyun ye example?** Isse dikhta hai ki greedy chunaav ko saabit karna padta hai, aur chhote `n` ke liye sets par poori search safe hai.

### Brute force

Parcels ko ek-ek karke har purani ya nayi trip me daalo. 14 parcels par lagbhag 19 crore bantware hain.

### Optimal

Chhota `n` bits me likhe sets ki taraf ishaara karta hai. Pehle har set ko allowed mark karo: wazan `W` ke andar aur koi bad pair nahi. Phir `best[mask]` set `mask` ke liye kam se kam trips hai. Set ka sabse chhota parcel kisi na kisi trip me jaayega, to `mask` ke andar ka har allowed group jisme wo ho, aazmao, aur bache parcels ke jawab me 1 jodo. Sabse chhota parcel fix karne se wahi bantwara doosre kram me dobara nahi dekhte. Saare sets milkar lagbhag 3^n / 2 steps lete hain.

## Code likho

Input padho, `fewestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-trips-quarrelling-boxes-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: trips ko greedy, sabse bhaari pehle, bharna, jo hamesha best nahi hota.

**Chhota `n` aur niyam wale groups hon, to subsets par kaam karo.**
