## Samasya

**Din `T` se din 0 tak `K` jumps ke raaste ke stops aise chuno ki kul KL cost sabse kam ho.**

```text
Input             Output
1                 2.000000000
3 1 2             3 1 0
0.9 0.8 0.5 0.2
1
```

Din 1 par rukne ki cost 1.5 + 0.5 = 2 hai aur din 2 par 2.3, isliye plan 3, 1, 0 hai.

## Samasya samjho

- Jump ke dono laws ka variance barabar hai, isliye sirf means ginte hain.
- Saaf photo ka andaza us din lagta hai jahan se jump shuru hota hai, jahan pahunchta hai wahan nahi.
- `K` jumps matlab plan mein `K + 1` din.

> **Note:** Har din ke liye saaf andaze ka squared error pata ho to ye formula kisi bhi data par chalta hai; normal data mein bas wo error aasaan hai.

## Hal tak pahuncho

### Example 1: haath se ek jump

Shares 0.5 aur 0.8, ek pixel, variance 1. Ratios 1 aur 4 hain. Shuru wale din bacha error 1 / (1 + 1) = 0.5 hai. Cost 0.5 * (4 - 1) * 0.5 = 0.75 hai.

**Kyun ye example?** Isme chhota roop laga hai; wahi shares diye gaye do laws mein rakho to bhi 0.75 aata hai.

### Brute force

Beech ke stops ke saare chunaav aazmao. 1200 din aur 100 jumps ke liye wo duniya ke atoms se bhi zyada hain.

### Optimal

Means ka farq $c$ ka factor guna andaze ka error hai. Us factor ka square divided by variance bas ratios share / (1 - share) ka farq hai. Isliye jump ki cost us farq ka aadha guna din t par bacha error hai. Ab best[k][t] din t se din 0 tak k jumps ki sabse kam cost ho: s par cost(t, s) + best[k - 1][s] ka minimum. Har k ek table ka row minimum hai. Chunaav yaad rakho aur plan wapas padho.

## Code likho

Input padho, `best_stops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K T^2 + T D) hai aur extra space O(T^2) hai.

Aam galti: Baar baar sabse achha ek stop jodte jaana. 2 jumps ka achha stop aksar 3 jumps ke raaste mein aata hai.

**Jab bound jumps mein toot jaaye, to schedule chunna shortest path hai.**
