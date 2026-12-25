## Samasya

**n alag bags k riders ko dene ke tareeke gino jisme kisi rider ke paas theek ek bag na ho.**

```text
Input   Output
1       21
4 3
```

4 bags aur 3 riders me sirf 4 ek rider ko, ya 2-2 do riders ko chalta hai, 3 + 18 = 21 plans.

## Samasya samjho

- Bags aur riders sab alag hain.
- Zero bag wala rider theek hai.
- n ek billion tak hai, to bags par koi table nahi ban sakti.

> **Note:** Rider ka bura event hai "theek ek bag". Inclusion-exclusion bina kisi bure event wale plans ginta hai.

## Hal tak pahuncho

### Example 1: bure plans ghatana

3 bags aur 2 riders lo. Saare plans: 8. Ek chune rider ke paas theek ek bag: bag ke 3 choice, baaki do bags doosre rider ko, to 3 plans, do baar 3 = 6. Dono ke paas theek ek: 3 bags me namumkin. Chalne wale: 8 - 6 = 2.

**Kyun ye example?** Do chalne wale plans hain saare bags ek rider par, jo haath se dikhta hai.

### Brute force

Riders ko ek ek karke lo aur chuno har ek kitne bags le, ek ko chhod kar. Ismein karib k·n² steps lagte hain, n billion ho to bekaar.

### Optimal

Chuno kaunse i riders bure hain, C(k, i). Unke akele bags kram se chuno, n(n-1)...(n-i+1). Baaki n - i bags baaki k - i riders me, (k-i)^(n-i). i = 0 se min(n, k) tak sign (-1)^i ke saath jodo. C(k, i) aur bags wala product ek i se agle par update hota hai, aur har power O(log n) leti hai. To ek test O(k log n) ka hai, n kitna bhi bada ho.

## Code likho

Input padho, `bagPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bags-to-riders-never-exactly-o-run]]

Time complexity O(k log n) a test hai aur extra space O(k) hai.

Aam galti: bure riders ke bags chunna bhool jaana, ya ek term pehle ruk jaana.

**Bure riders ko majboor karo, baaki free gino, aur sign badalte raho.**
