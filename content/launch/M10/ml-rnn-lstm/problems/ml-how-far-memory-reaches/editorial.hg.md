## Samasya

**Har lag ke liye aakhri state se us pichhli state tak ke slopes ka size nikalo, aur wo pehla lag jahan size floor se neeche hai.**

```text
Input       Output
1           -1
2 1 1 0.2   1.000000e+00 5.000000e-01 2.500000e-01
0.0
0.0
0.0
1.0
0.5
0.0
```

Saari states 0 hain to har step peeche size aadha karta hai, aur 0.25 ab bhi 0.2 se kam nahi hai.

## Samasya samjho

- Ek step ke slopes hain $(1 - h_{t,i}^2) \cdot U_{ji}$: row `i` nayi jagah hai, column `j` purani.
- tanh ka slope us state se banta hai jo step banata hai.
- Floor se neeche wala sabse chhota lag gina jaata hai, chahe baad ka size bada ho.

> **Note:** Training apne sandesh isi product ke raaste bhejti hai. Bahut chhote size ka matlab hai ki shuru ke words kuch nahi sikhate; bahut bade size se training uchhalti hai.

## Hal tak pahuncho

### Example 1: ek number ki state

Maano `U` = 2 hai aur aakhri do states 0.9 aur 0.5 hain, 0.5 sabse aakhri. Aakhri step ka slope (1 - 0.25) guna 2 = 1.5 hai. Usse pehle wale ka (1 - 0.81) guna 2 = 0.38 hai. To sizes 1, 1.5 aur 0.57 hain: pehle upar, phir neeche.

**Kyun ye example?** Isse dikhta hai ki bada `U` hamesha badhat nahi deta, kyunki 1 ke paas wali state ka slope lagbhag zero hota hai.

### Brute force

Har lag ke liye har disha ko dobara aakhri word tak aage le jao. 3000 words par ye millions matrix steps hain.

### Optimal

Ek forward pass ki saari states rakho. Identity se shuru karo aur aakhri step se peeche chalo. Har lag matrix ko right se ek aur step se guna karta hai: columns guna tanh slopes, phir `U` transpose. Har lag par ek product kaafi hai.

## Code likho

Input padho, `memory_reach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T k^3) hai aur extra space O(T k) hai.

Aam galti: Pehle wale step ko left taraf jodna. Numbers mein farq nahi padta, matrices mein padta hai.

**Product ko ant se banao, phir har lag bas ek step aur hai.**
