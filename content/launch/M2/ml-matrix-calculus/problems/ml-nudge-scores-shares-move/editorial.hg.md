## Samasya

**Har dish ka share nikalo, aur ye bhi ki saare scores di hui disha mein saath hilein to wo share kis speed se badalta hai.**

```text
Input            Output
1                0.333333333 0.333333333 0.333333333
2 3 2.0          0.666666667 -0.333333333 -0.333333333
0.00 0.00 0.00   0.333333333 0.333333333 0.333333333
7.00 7.00 7.00   0.000000000 0.000000000 0.000000000
6.00 0.00 0.00
4.00 4.00 4.00
```

Pehla score 6 ki speed se hilta hai aur baaki khade hain, isliye mean speed 2 hai. Pehla usse 4 upar hai: 4 / 3 / 2 = 2/3.

## Samasya samjho

- Har row ke apne shares hain; rows ke beech kuch nahi judta.
- Ek row ki speeds ka sum hamesha 0 hai, kyunki shares ka sum hamesha 1 hai.
- `tau` do baar kaam karta hai: shares ke andar aur ek baar aur speed mein.

> **Note:** Jis dish ka score badh raha hai wo bhi screen kho sakti hai. Wo tabhi paati hai jab mean se tez badhe.

## Hal tak pahuncho

### Example 1: do dishes, ek aage

Shares 0.8 aur 0.2 lo, tau 1, aur speeds 1 aur 6. Mean speed 0.8 + 1.2 = 2 hai. Pehli dish 0.8·(1 - 2) = -0.8 se badalti hai, doosri 0.2·(6 - 2) = 0.8 se.

**Kyun ye example?** Pehla score badhta hai, phir bhi uska share girta hai, kyunki doosra zyada tez badhta hai.

### Brute force

Har share ke saamne har score ki table banao. 20000 dishes par ye 400 million cells hain, 3.2 GB, sirf ek row ke liye.

### Optimal

Table ke diagonal par $p_i$ hai, har jagah se $p_i p_j$ ghata hua, aur sab $\tau$ se divide. Times `v` ye $p_i v_i - p_i \sum_j p_j v_j$ hai. Sum poori row ke liye ek hi hai, isliye use ek baar nikalo. Shares ke liye pehle row ka sabse bada score ghata do: shares nahi badalte, aur `exp` ko kabhi 0 se bada number nahi milta.

## Code likho

Input padho, `shares_and_change` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Sirf $p_i(1 - p_i)v_i$ lena. Ye table ka diagonal hai, jo tabhi sahi hai jab koi aur score na hile.

**Share utna hi hilta hai jitna uska score bheed ke average se tez bhaagta hai.**
