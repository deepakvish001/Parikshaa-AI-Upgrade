## Samasya

**Kuch batches se teen tareekon se range chuno, aur har ek ka scale batao aur ye ki baad ki kitni values uske bahar girti hain.**

```text
Input                             Output
1                                 -3.000000000 12.000000000 5.000000000 0.200000000
3 2 5 2 0.50 20.00                -2.000000000 7.500000000 3.166666667 0.600000000
-1.000 2.000                      -2.000000000 4.000000000 2.000000000 0.800000000
-3.000 4.000
-2.000 12.000
-2.500 1.000 6.000 8.000 13.000
```

Aakhri batch mein 12 hai. All-time use poora leta hai, average aadhe raaste 7.5 tak jaata hai, aur percentile 4 par rehta hai.

## Samasya samjho

- Average pehle batch se shuru hota hai; use zeros ke saath nahi milate.
- Percentile saari values ek saath leta hai, batch ke hisaab se nahi.
- Hissa badhai hui range ke hisaab se gina jaata hai.

> **Note:** Chhota scale aur chhota hissa ek doosre ke khilaaf kheenchte hain. Chaudi range kuch nahi kaatti par uske nishaan mote hain; tang range andar baareek hai aur sire kaatti hai.

## Hal tak pahuncho

### Example 1: do shaant batches aur ek shor wala

Teen batches ki sabse badi values 2, 2 aur 10 hain, sabse chhoti values sab 0 hain, aur m = 0.9 hai. All-time 10 par khatam hota hai. Average 2, 2, phir 0.9 guna 2 + 0.1 guna 10 = 2.8 chalta hai. 2 bits ke saath scales 3.33 aur 0.93 hain.

**Kyun ye example?** Ek shor wala batch turant dikhata hai ki har tareeka us par kitna bharosa karta hai.

### Brute force

Rules ko lists aur loops se likho: saari values sort karo, batches par chalo, har unseen value compare karo. Kaam usi order ka hai, par har step dheema hai.

### Optimal

Har row ki sabse chhoti aur sabse badi value ek baar lo. All-time ko sirf in do arrays ke sire chahiye, aur moving average batches par ek chhota loop hai. `np.percentile` se dono jagah ek hi call mein lo. Phir ek hi saanjha code teeno ke liye range badhata, scale nikalta aur ginta hai.

## Code likho

Input padho, `three_ranges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k * n * log(k * n) + u) hai aur extra space O(k * n + u) hai.

Aam galti: Weights ulat dena. `m` beete hue ka hai; naye batch par 0.9 lagao to range har ajeeb value ke peeche bhaagti hai.

**Tay karo ki jo value sirf ek baar dekhi hai us par kitna bharosa karna hai.**
