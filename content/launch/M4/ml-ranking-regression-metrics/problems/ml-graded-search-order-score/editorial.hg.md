## Samasya

**Dikhaye gaye achaar ke points jodo, neeche ki jagah ko kam weight dekar, aur sum ko sabse achhe mumkin order se compare karo.**

```text
Input                  Output
1                      7.630930 1.000000
2 3 2                  2.892789 0.796708
0.9000 0.4000 0.7000
0.6000 0.8000 0.1000
3 0 1
2 1 0
```

Sample 1 ki search 2 grade 1 ko grade 2 ke upar dikhati hai. Isse 3.630930 ki jagah 2.892789 milta hai, isliye NDCG 0.796708 hai.

## Samasya samjho

- `scores` order tay karta hai, `grades` points tay karta hai.
- Barabar scores mein chhota column pehle rehta hai.
- `k` agar `m` se bada ho to har achaar ginta hai.

> **Note:** Points tezi se badhte hain: grade 5 ke 31 aur grade 1 ka sirf 1. Upar ek shaandaar achaar kai theek-thaak achaar se behtar hai.

## Hal tak pahuncho

### Example 1: teen achaar

Dikhaye grades 0, 2, 1 aur k = 3. DCG 0 + 3/1.584963 + 1/2 = 2.392789 hai. Ideal 2, 1, 0 se 3 + 0.630930 = 3.630930. NDCG 0.659002 hai.

**Kyun ye example?** Upar ek kharab achaar har achhe achaar ko ek jagah neeche dhakel deta hai.

### Brute force

Har search ko loop se sort karo aur term by term jodo. 5,000 searches ke 60,000 achaar par Python ka time hazaaron chhote sorts aur sums mein jaata hai.

### Optimal

Divisor sirf jagah par depend karta hai, isliye weights ki ek row kaafi hai. Saari rows ko negative score par stable sort se ek saath sort karo aur grades ko saath le jao. Ideal order kaunsa hai? Chhota grade bade ke upar ho to swap se sum kabhi nahi ghatta, isliye ghatte grades sabse achhe hain. Dono ko k par kaato aur weights se multiply karo. Sirf wahan divide karo jahan ideal 0 se upar ho.

## Code likho

Input padho, `order_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q m log m) hai aur extra space O(q m) hai.

Aam galti: Ideal ko sirf k dikhe hue achaar se banana. Tab sabse achha achaar chhupane wala page bhi 1 pa sakta hai.

**Order ko us sab se compare karo jo dukaan dikha sakti thi.**
