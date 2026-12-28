## Samasya

**Rating model ke slopes wale program ki har galti dhoondho; model ko sirf rated cells se seekhna hai.**

```text
Input       Output
1           7.500000000
2 2 1 0.5   0.000000000
4 99        3.000000000
-1 1        -3.000000000
1 0         3.000000000
0 1
2
1
1
2
```

Misses -2 aur 1 hain, dono 2 rated cells se divide hote hain. Number 99 ka koi kaam nahi, wo chahe jo ho.

## Samasya samjho

- Kaunsa cell gina jaayega ye `M` tay karta hai, `X` ki value nahi.
- Loss aur uske slopes ek hi ginti se divide hone chahiye.
- Penalty har number par lagti hai, rated ho ya nahi.

> **Note:** Loss sahi tha aur slopes galat. Aisa program chupchaap chalta hai, isliye kuch slopes ko hamesha chhote dhakke se milao.

## Hal tak pahuncho

### Example 1: naya shape transpose kyun nahi hai

Misses [[1, 2, 3], [4, 5, 6]] 2 students aur 3 dishes ke hain. Dish 1 ko 1 aur 4 milne chahiye. 3 rows mein reshape use 1 aur 2 deta hai, jo student 1 ke do alag dishes ke misses hain.

**Kyun ye example?** Ek dish ho to dono se wahi column milta hai, isiliye pehli jaanch theek lagi.

### Brute force

Rated cells par loops mein chalo aur har hissa jodo. Ye sahi hai, aur theek kiye program ki jaanch ke liye kaafi chhota.

### Optimal

Chaar galtiyan hain. Mask ko poora miss 0 karna chahiye, sirf rating nahi, warna unrated cell apna andaza 0 ki taraf kheenchta hai. Slopes mein rated cells ki ginti honi chahiye, jaise loss mein hai. Dishes ko misses ki transpose table chahiye. Aur ginti 0 ho to use 1 banana hai, taaki pehla hissa 0 ban jaaye.

## Code likho

Input padho, `loss_and_pulls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m k) hai aur extra space O(n m) hai.

Aam galti: Pehli marammat ke baad ruk jaana. Ek galti doosri ko chhupati hai, isliye non-square shapes, khaali cells aur bilkul khaali table saath mein aazmao.

**Slope tabhi sahi hai jab wo theek usi loss ka ho jo tumne likha.**
