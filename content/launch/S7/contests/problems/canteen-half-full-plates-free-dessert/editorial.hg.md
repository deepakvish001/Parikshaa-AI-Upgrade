## Samasya

**Har dost half ya full plate leta hai, full zyada se zyada k; kam se kam t wala sabse chhota bill nikaalo.**

```text
Input    Output
3 1 20   20
4 9
5 7
6 15
```

Sirf ek dost full plate le sakta hai. Use pehle dost ko dene par theek 20 banta hai, to isse behtar bill nahi ho sakta.

## Samasya samjho

- Har dost ko ek plate mangani hi hai, half ya full.
- k sirf full plates par limit hai, aur kam lena theek hai.
- Bill t se bada ho sakta hai; hume aisa sabse chhota bill chahiye.

> **Note:** Sabse bade price jump pehle lena fail hota hai, kyunki maqsad t ke theek upar pahunchna hai, jaldi pahunchna nahi.

## Hal tak pahuncho

### Example 1: chhota jump bade se behtar

Do dost, prices 3 ya 10 aur 3 ya 5, `k = 1`, `t = 8`. Pehle ko upgrade karo to 13. Doosre ko karo to 8, jo behtar hai.

**Kyun ye example?** Isse dikhta hai ki possible bills ka poora set matter karta hai.

### Brute force

Har dost ke liye half aur full try karo. 2^100 orders hain.

### Optimal

Koi bill 100000 se bada nahi. Har bill ke liye `fewest` rakho, yaani use banane wali sabse kam full plates. Doston ko ek ek jodo. Naya bill `s`, `s - h` se same ginti ke saath aata hai, ya `s - f` se ek zyada ke saath. Bills par bade se chhote chalo taaki values abhi bhi pehle wale doston ki rahein. Har dost ko order karna hi hai, to nayi value purani ko hata deti hai. Aakhir me t se pehla bill lo jiski ginti k ya kam ho.

## Code likho

Input padho, `smallestBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-half-full-plates-free-run]]

Time complexity O(n · S), S is the sum of the full prices hai aur extra space O(S) hai.

Aam galti: jab koi chunaav s tak na le jaaye tab purani value rakhna, jaise dost ne kuch mangaya hi nahi.

**Har insaan ke do chunaav hon to possible sums aur har sum ki sabse sasti extra jaankari rakho.**
