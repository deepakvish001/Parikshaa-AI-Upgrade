## Samasya

**Gradient arrays ki list ko number by number aur kul lambai se roko, aur naapo ki pehla tareeka use kitna modta hai.**

```text
Input             Output
1                 0.84381962
2 2.0000 6.5000   2.00000000 0.00000000
2 0               2.00000000 -2.00000000
3.0000 0.0000     1.50000000 0.00000000
1 2               2.00000000 -6.00000000
4.0000 -12.0000
```

Squares 9, 0, 16 aur 144 hain, kul 169, isliye norm 13 hai. Limit 6.5 ke saath dono arrays ka factor 0.5 hai.

## Samasya samjho

- Poori list ka ek hi norm hai, har array ka alag nahi.
- Jo gradient pehle se chhota hai use chheda nahi jaata.
- Bulane wale ke arrays jaise the waise hi rehne chahiye.

> **Note:** Doosra cosine hamesha 1 hota, kyunki sab numbers ke liye ek positive factor sirf lambai badalta hai. Isiliye lambe networks ki training mein zyadatar norm hi roka jaata hai.

## Hal tak pahuncho

### Example 1: do layers, dono mein ek number

Numbers 1 aur 7 hain, wall 2, limit 5. Wall se 1 aur 2 mile. Norm 7.071 hai, factor 0.707, aur lambai ki rok se 0.707 aur 4.950 mile. Purana ratio 7 doosre mein bacha raha aur pehle mein 2 ho gaya.

**Kyun ye example?** Do numbers ho to dono arrows bana kar dekh sakte ho ki ek mud gaya.

### Brute force

Saare numbers ek Python list mein copy karo aur ek ek karke dekho. Sahi hai, par millions weights ke liye dheema.

### Optimal

Har array ko naye array mein clamp karo. Norm ke liye har array ke squares ka sum jodo aur ant mein ek root lo. Norm `limit` se bada ho to factor dono ka ratio hai, warna 1. Do aur sums se cosine milta hai. Sab zero wale case ka jawab divide karne se pehle do.

## Code likho

Input padho, `cap_both_ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N) hai aur extra space O(N) hai.

Aam galti: Har array ko uske apne norm se rokna. Tab bada layer chhota hota hai aur shaant layer nahi, isliye step kahin aur jaata hai.

**Ek vector, ek lambai, ek factor.**
