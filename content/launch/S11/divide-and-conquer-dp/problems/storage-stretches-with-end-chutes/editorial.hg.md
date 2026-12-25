## Samasya

**Bins ko `k` sections me baanto, har section ek sire se khaali ho, aur dhakelna sabse kam ho.**

```text
Input       Output
5 2         4
9 1 1 1 9
```

Bin 2 ke baad kaatne par dono bhaari bins chute par hain, ek left sire par aur ek right sire par, total 4.

## Samasya samjho

- Chute section ke pehle ya aakhri bin par hota hai.
- `w[i]` quintal ko `d` bins hilane ka kharcha `w[i] * d` hai.
- Har section me kam se kam ek bin hai.

> **Note:** Alag sections alag side chun sakte hain.

## Hal tak pahuncho

### Example 1: door ke sire par bhaari bin

Bins 2, 3, 10 ko ek section lo. Left chute ka kharcha 3 plus 20, yaani 23. Right chute ka 4 plus 3, yaani 7. To right sira jeetta hai.

**Kyun ye example?** Ek bhaari bin side tay karta hai, aur aur bins jodne se ye chunaav palat sakta hai.

### Brute force

Har layer aur end ke liye aakhri section badhao aur dono kharche rakho. Sabse bade size par ye karib 160 million steps hain.

### Optimal

`w` aur `i * w` ke prefix sums se section ki har side O(1) me milti hai. Dono me se chhoti cost best cut ko ek disha me nahi rakhti, kyunki section apni side palat sakta hai. Lekin ek side akele dekho. Left chute ki cost ho ya right chute ki, naya bin lambe section me chhote section se zyada ya barabar jodta hai. To dono ka apna best cut monotone hai. Chhoti side ka sab cuts par minimum, dono alag minimums me se chhota hi hai. Isliye layer do baar bharo aur chhoti value rakho.

## Code likho

Input padho, `leastMoving` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:storage-stretches-with-end-chu-run]]

Time complexity O(k · n log n) hai aur extra space O(n) hai.

Aam galti: Dono costs ke minimum par ek hi divide and conquer chalana. Chhote examples pass hote hain, baaki fail.

**Do achhi costs ka minimum ek mushkil sawaal nahi, do aasaan sawaal hain.**
