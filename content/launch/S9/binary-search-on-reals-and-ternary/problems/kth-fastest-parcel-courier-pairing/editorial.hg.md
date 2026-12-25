## Samasya

**Saare `dist[i] / speed[j]` ko sort karne par jagah `k` wali value batao.**

```text
Input   Output
2 3 3   4.000000000
6 12
1 2 3
```

Sorted times 2, 3, 4, 6, 6, 12 hain, to jagah 3 par 4 hai.

## Samasya samjho

- Har parcel har rider ke saath pair hota hai, yaani `n · m` times.
- `k` 2.5·10^9 tak ja sakta hai, jo 32-bit number me nahi aata.
- Barabar times alag alag jagah lete hain.

> **Note:** Sirf value chahiye, kis pair ne banayi ye nahi.

## Hal tak pahuncho

### Example 1: do parcels aur do riders

Distances 3 aur 8, speeds 2 aur 4, aur k = 3 lo. T = 1.5 par speed 2 wala rider 3 km tak aur speed 4 wala 6 km tak pahunchta hai, to dono sirf pehla parcel cover karte hain: 2 pairs. Ye 3 se kam hai. T = 2 par speed 4 wala 8 km tak pahunchta hai: 3 pairs. To jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki ginti kuch time values par chhalang maarti hai, aur jawab pehla T hai jahan wo k tak pahunche.

### Brute force

Saare n · m times banao aur sort karo. Dono 5·10^4 hon to 2.5·10^9 numbers bante hain, jo memory se bahut bahar hai.

### Optimal

Time T ko "kaafi" kaho jab kam se kam k pairings T ya kam time lein. T kaafi hai to har bada T bhi kaafi hai, isliye bisection chalega. Ginne ke liye distances sort karo. Speed s wala rider dist ≤ T · s wale parcels cover karta hai, jo ek binary search se milte hain. Sab riders par jodo. Saath rounds me sabse chhota kaafi T achchhi precision se mil jaata hai.

## Code likho

Input padho, `kthTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-fastest-parcel-courier-pai-run]]

Time complexity O((n + m) log n + 60 · m log n) hai aur extra space O(n + m) hai.

Aam galti: ginti ko 32-bit integer me rakhna, ya sirf poore ghanton me search karna.

**Bahut zyada pairs me k-th value chahiye to value search karo aur list banane ki jagah gino.**
