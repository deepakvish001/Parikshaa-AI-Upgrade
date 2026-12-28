## Samasya

**Saari sightings se har din ke liye naav ki expected position do, aur un sightings ki log density.**

```text
Input            Output
2                12.000000 -2.958659
1 10 3 4 1 1 4   5.000000 7.000000 0.000000
14
2 5 2 1 1 1 1
nan nan
```

Plan 10 kehta hai aur reading 14, dono ka variance 4 hai, isliye jawab beech mein hai. Reading ka apna phailaav naav ka 4 plus aankh ka 4 hai.

## Samasya samjho

- `px`, `pv`, `q` aur `r` variance hain, standard deviation nahi.
- Kohre wala din logarithm mein kuch nahi jodta.
- Baad ki sighting pehle ke dinon ka jawab bhi badalti hai.

> **Note:** Speed kabhi dikhti nahi. Wo isliye seekhi jaati hai kyunki position aur speed ko saath rakha jaata hai, unke covariance ke saath.

## Hal tak pahuncho

### Example 1: do din, ek reading

x0 = 0, v0 = 2, px = 1, pv = 1, q = 1, r = 2, readings nan aur 6. Day 2 ka plan 2 hai, variance 1 + 1 = 2. Reading 4 zyada hai aur uska variance 2 + 2 = 4 hai, isliye day 2 utna hilta hai: 4 · 2 / 4 = 2, yaani 4 par. Day 1 ka day 2 ke saath saanjha variance 1 hai, isliye wo 4 · 1 / 4 = 1 hilta hai, yaani 1 par.

**Kyun ye example?** Day 1 kabhi dikha nahi, phir bhi day 2 ki reading use hilati hai.

### Brute force

Saari positions aur readings milkar ek badi normal distribution hain. 20,000 dinon ki covariance table mein 400 million entries hain, aur use solve karna limit se bahut zyada time leta hai.

### Optimal

Aaj ka andaza wo sab rakhta hai jo beeta hua bata sakta hai, isliye purane din chhode ja sakte hain. Aage: reading andaze ko utna kheenchti hai jitna kul variance mein naav ka hissa hai, phir din ki chaal speed ko position mein milati hai aur `q` jodti hai. Peeche: aakhri din final hai. Har pehle din ke liye agle din ka final jawab lo, uski prediction ghatao, aur dono dinon ke covariance se mila hissa aage do.

## Code likho

Input padho, `trace_boat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Khaali din ko 0 padhna, ya us din ko poora chhod dena. Reading nahi aati, par naav chalti rehti hai aur phailaav badhta rehta hai.

**Aage chalo to jodo, peeche chalo to baanto.**
