## Samasya

**Rows ke sets par bani us table ko theek karo jo rows ke har order par model ka exact mean aur variance deti hai.**

```text
Input         Output
1             1.00000000 1.62666667 0.08675556
3 1 0 0.1 1
0 0 0
0 0 10
```

Bias 2, 1.6 ya 1.28 par khatam hota hai, har ek chhe mein se do orders mein. Unka variance 0.08675556 hai.

## Samasya samjho

- Ek entry ek set ke saare orders ke liye hai, ek order ke liye nahi.
- Set ki har row barabar baar aakhri aati hai.
- Variance `q` par guess ka hai, isliye slope aur bias saath mein ginte hain.

> **Note:** Asli training mein bhi ye phailaav hota hai: isi wajah se ek recipe ke do seeds do model dete hain.

## Hal tak pahuncho

### Example 1: teen rows, ek number

Sample 1 mein 10 wali row aur ek aur row ka set lo. Uske do orders 2 aur 1.6 par khatam hote hain: mean 1.8 hai aur squares ka mean 3.28. Mean ka square 3.24 hai. Sirf 1.8 rakha to gayab 0.04 hamesha ke liye kho gaya.

**Kyun ye example?** Ye sabse chhota set hai jiske orders aapas mein alag hain.

### Brute force

Har order ke liye ek baar train karo. 16 rows par ye lagbhag 21 million million runs hain.

### Optimal

Set ki aakhri row uski har row barabar baar hoti hai, aur usse pehle baaki rows kisi bhi order mein aati hain. Isliye orders par har mean aakhri row par ek average hai. Weights ke liye ye chalta hai kyunki step unmein linear hai. Products ke liye bhi chalta hai, agar products khud saath chalen: `M @ square @ M.T`. Ant mein mean ka square ghatao.

## Code likho

Input padho, `order_stats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: Raaste mein mean ka square lena. Mean pehle hi bhool chuka hai ki uske orders kitne door the.

**Ant mein phailaav chahiye to squares ko shuru se saath lekar chalo.**
