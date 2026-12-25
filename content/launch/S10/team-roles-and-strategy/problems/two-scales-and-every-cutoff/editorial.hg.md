## Samasya

**Har lot ko do me se ek taraazu par rakho taaki sab on time hon aur baad wala taraazu jitna jaldi ho ruke.**

```text
Input     Output
4         6
2 3 3 3
4 4 9 9
```

Pehle do lots alag taraazu par jaate hain, loads 2 aur 3. Baad ke do lots se loads 5 aur 6 bante hain, aur 11 minute isse behtar nahi bant sakte.

## Samasya samjho

- Ek taraazu par sabse pehla cut-off pehle, yahi best order hai.
- Cut-off order me pehle kuch lots ke baad dono loads ka total pata hota hai.
- Jawab end me dono loads me se bada wala hai.

> **Note:** Adhoore plan ko batane ke liye ek number, pehle taraazu ka load, kaafi hai.

## Hal tak pahuncho

### Example 1: ek greedy jo fail hota hai

2, 3 aur 5 minute ke lots lo jinke cut-off 5, 5 aur 6 hain. Agla lot halke taraazu par rakhne se loads 2 aur 3 bante hain, phir 5 minute wala kahin fit nahi hota. 2 aur 3 ek hi taraazu par rakho to loads 5 aur 5, sab on time.

**Kyun ye example?** Isse dikhta hai ki shuru ki choice khuli rakhni padti hai.

### Brute force

Har lot ke liye dono taraazu try karna 2^500 plans hai, har limit se bahar.

### Optimal

Lots ko cut-off se sort karo. Pehle taraazu ka har possible load `x` rakho; doosre par `total - x` hai. `d` minute aur cut-off `c` wale naye lot ko pehla taraazu le sakta hai agar `x + d`, `c` tak ho, aur doosra agar `total - x + d`, `c` tak ho. Ye 500 lots aur zyada se zyada 50000 loads par subset-sum hai. End me sabse chhota `max(x, total - x)` lo.

## Code likho

Input padho, `finishBoth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-scales-and-every-cutoff-run]]

Time complexity O(n · S), S is the sum of all d hai aur extra space O(S) hai.

Aam galti: har lot ko turant kam busy taraazu par dena. Baad ka lamba lot doosra split maang sakta hai.

**Deadlines hon to pehle sort karo; phir knapsack ko sirf ek load chahiye.**
