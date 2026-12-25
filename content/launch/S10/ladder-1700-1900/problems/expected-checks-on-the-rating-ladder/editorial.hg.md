## Samasya

**Level `s` se level `t` tak jaane ke expected checks nikaalo.**

```text
Input     Output
4 3       34
100 0 0   8
50 0 50   30
50 50 0
20 80 0
0 4
1 3
2 4
```

Chaar levels ka cost 1, 3, 5 aur 25 checks hai, aur query un levels ke costs jodti hai jinhe wo paar karti hai.

## Samasya samjho

- Pilot ek baar me ek hi level upar jaata hai, to level `t` pehle ke har level se hokar aata hai.
- Girna pilot ko neeche bhejta hai, upar ke kisi level ko skip nahi karta.
- Jis check se kuch nahi badla, wo bhi gina jaata hai.

> **Note:** Expected values fractions hain, par har step sirf 100 tak ke number se divide karta hai.

## Hal tak pahuncho

### Example 1: do mushkil levels

Maano level 0 me `a = 50` hai, aur level 1 me `a = 25, b = 25`. Level 0 ko 2 checks chahiye. Level 1 ke liye likho `E = 1 + 0.25 (2 + E) + 0.5 E`. Pehla hissa ye check hai, neeche girne par 2 aur phir E, aur wahi rehne par phir E. To `0.25 E = 1.5` aur `E = 6`. 0 se 2 ka jawab 8 hai.

**Kyun ye example?** Isse dikhta hai ki pehle wale level costs agle level me kahan aate hain.

### Brute force

Har level ki equation likho aur har query ke liye system solve karo. Har query par cubic kaam, 40000 levels par namumkin.

### Optimal

`E_i` = `i` se `i + 1` ka time. Ek step neeche girne par wapas aane me `E_(i-1)` lagta hai, poora girne par `E_0 + … + E_(i-1)`. `E_i` wale terms left me laane par `a_i E_i = 100 + b_i E_(i-1) + c_i S_i` milta hai. Ise ek baar banao, phir har query `S_t - S_s` hai.

## Code likho

Input padho, `expectedChecks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:expected-checks-on-the-rating-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: Calculation level `s` se dobara shuru karna. Girne par pilot level 0 par jaata hai, `s` par nahi.

**Lambe safar ko ek-ek step me kaato, har step ka cost sirf pehle walon se banta hai.**
