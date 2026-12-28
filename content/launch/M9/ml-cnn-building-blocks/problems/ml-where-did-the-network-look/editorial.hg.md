## Samasya

**Ek class ke do heat maps banao, ek uske weights se aur ek uske log chance ke gradient se, aur naapo ki wo kitne milte hain.**

```text
Input           Output
1               0.76190476
2 1 2 2 0 1 4   0.75000000 0.81250000 0.93750000 1.00000000
1 3             0.33333333 0.50000000 0.83333333 1.00000000
4 2
2 1
1 1
0 0
```

Channel 2 ka weight dono classes mein 1 hai, isliye wo map 1 ko uthata hai par map 2 mein uska koi hissa nahi.

## Samasya samjho

- Channel ke har cell ka gradient ek hi hai, kyunki pehle channel ka mean liya jaata hai.
- Map 1 poochta hai ki c ka score kis se badhta hai. Map 2 poochta hai ki c doosron se upar kis se jaata hai.
- Scaling ke baad saare channel weights ka common positive factor maayne nahi rakhta.

> **Note:** Seedhe score ka gradient lete to a_k = W[c, k] / (h · w) hota, aur dono maps hamesha milte.

## Hal tak pahuncho

### Example 1: teen classes

Ek channel ka weight class c ke liye 4 hai aur do doosri classes ke liye 1 aur 3, jinke chances aapas mein barabar hain. Farq 3 aur 1 hain, isliye common factor chhod kar channel ka weight 2 hai. Agar doosre channel ke weights 5, 5 aur 5 hain, to uska weight 0 hai aur wo gayab ho jaata hai.

**Kyun ye example?** Isme dono asar dikhte hain: rival channel ko kamzor karta hai, aur jo channel sabko pasand hai wo nikal jaata hai.

### Brute force

Formula ko decimals ke saath chalao. Scores mein 900 ka farq ho to 1 − p_c lagbhag 10 ki power −391 hai, isliye sainkdon digits chahiye.

### Optimal

s_m ke hisaab se ln p_c ka derivative −p_m hai, aur s_c ke liye 1 − p_c. 1 − p_c doosre chances ka sum hai, isliye a_k doosri classes par p_m · (W[c, k] − W[m, k]) ka sum hai, h · w se divide kiya hua. Doosron ke saare p_m mein ek hi bahut chhota factor hai, aur step 3 use hata deta hai. Isliye sirf doosri classes par softmax lo, maps banao, kaato, bada karo aur scale karo.

## Code likho

Input padho, `where_it_looked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K h w + M K + height · width) hai aur extra space O(K h w + M K + height · width) hai.

Aam galti: W[c] − p · W seedhe nikaalna. Pakke network mein computer ke liye dono hisse barabar hote hain, aur map 2 khaali ya sirf shor hota hai.

**Poocho ki class ke liye doosron ke mukable kya bolta hai, aur wo farq rounding ke kha jaane se pehle nikaalo.**
