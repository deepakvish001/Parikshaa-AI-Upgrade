## Samasya

**Theek k gifts ke wo sets gino jinka total lo aur hi ke beech ho.**

```text
Input     Output
4 2 5 7   4
1 4 3 2
```

1, 4, 3, 2 ke chhe jode 5, 4, 3, 7, 6 aur 5 ke hain. Inme se chaar 5 se 7 ke beech hain.

## Samasya samjho

- Hamper gifts ka set hai, isliye barabar daam wale alag gifts alag gine jaate hain.
- Theek `k` gifts, zyada se zyada `k` nahi.
- Total 34 billion tak jaata hai, to 64 bit chahiye.

> **Note:** n sirf 34 hai. Saare sets try karne ke liye bada, par ek half ke saare sets ke liye chhota.

## Hal tak pahuncho

### Example 1: chhe gifts, teen teen ke do halves

Left gifts 2, 5, 6 aur right gifts 1, 3, 7 lo, k = 2 aur range 8 se 9. Left se 0 gift ho to right ka joda chahiye: 4, 8, 10, yani ek hit. Left se 1 gift: 2 ke saath 7 (9), 5 ke saath 3 (8), 6 ke saath 3 (9), teen hits. Left se 2 gifts (7, 8, 11) aur right se koi nahi: 8 ek hit. Total 5.

**Kyun ye example?** Isme do gifts ko halves me baantne ke teeno tareeke aate hain.

### Brute force

k gifts ka har set try karo. 34 gifts aur k = 17 par 2 billion se zyada sets hain.

### Optimal

Har half me zyada se zyada 2^17 sets hain. Unke sums gifts ki ginti ke hisaab se groups me rakho. c gifts wala left sum sirf k - c gifts wale right sum se judta hai, jo lo - s aur hi - s ke beech ho. Har right group sort karke do binary search lagao.

## Code likho

Input padho, `countHampers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gift-hamper-exact-items-budget-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: set ka size bhool kar kisi bhi left sum ko kisi bhi right sum se milana.

**n 35 ke aas paas ho to do halves socho.**
