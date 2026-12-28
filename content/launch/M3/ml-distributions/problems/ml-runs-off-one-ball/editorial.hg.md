## Samasya

**Ek ball ke run ka lambe samay ka average nikaalo aur usse squared doori ka average.**

```text
Input             Output
1                 1.700000 4.210000
4
0 1 4 6
0.4 0.3 0.2 0.1
```

Values 1, 4 aur 6 mean mein 0.3, 0.8 aur 0.6 jodti hain, to mean 1.7 hai. Value 6 kam aati hai, par door hai, isliye variance 4.21 ka sabse bada hissa wahi laati hai.

## Samasya samjho

- `chance[i]` `runs[i]` ka hai: dono arrays saath saath padhe jaate hain.
- Chance ka jod 1 hai, isliye weighted sum khud hi average hai.
- Koi chance 0 ho sakta hai; tab wo value kuch nahi badalti.

> **Note:** Variance squared run mein hota hai. Uska square root, yaani standard deviation, phir se run mein hota hai.

## Hal tak pahuncho

### Example 1: ball par wicket ya nahi

1 ka matlab wicket, chance 0.3, aur 0 ka matlab wicket nahi, chance 0.7. Mean 0.3 hai. Squared doori 0.49 aur 0.09 hai, to variance 0.3 x 0.49 + 0.7 x 0.09 = 0.21 hai, jo 0.3 x 0.7 hai.

**Kyun ye example?** Sirf 0 aur 1 wali table ka mean p aur variance p(1 - p) hota hai. Ye jodi baar baar milegi.

### Brute force

Ek loop value guna chance jodta hai, doosra loop squared doori jodta hai. Ye kaafi tez hai; NumPy bas ise chhota kar deta hai.

### Optimal

`chance * runs` jagah jagah guna karta hai, aur uska sum mean hai. Saare runs se ek saath mean ghatao, square karo, chance se guna karo aur phir jodo.

## Code likho

Input padho, `runs_mean_and_variance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: `np.mean(runs)` likh dena. Wo har value ko barabar wazan deta hai, jaise chhakka utna hi aam ho jitni khaali ball.

**Har value ko uske chance se tolo, pehle mean ke liye, phir squared doori ke liye.**
