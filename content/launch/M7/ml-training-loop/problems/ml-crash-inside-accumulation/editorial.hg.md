## Samasya

**Poora training loop aisa likho ki wo kisi bhi plate ke baad ruk sake aur baad mein chhote state se aage badhe.**

```text
Input                  Output
1                      2 1 2.250000
3 1 1 1 2 1 10 1 5 2   3.500000
0.5 4 0                3.500000
0                      4 2 2.250000
1 2                    3.500000
1 1                    3.500000
1 2
1 4
1 2
```

Pehli baari state mein ek row ka slope -4 chhodti hai. Doosri -2 jodti hai, aur step mean -3 leta hai, bilkul waise jaise bina kaate hota.

## Samasya samjho

- Slopes sum ki tarah jodte hain; clipping ek hi baar hoti hai, rows se divide karne ke baad.
- Rate sirf step count par tika hai, isliye wahi ginti kaafi hai.
- `done` bhi state ka hissa hai.

> **Note:** Asli jobs aksar sirf step ke theek baad save karte hain. Tab kuch adhoora nahi hota, badle mein kuch plates do baar karni padti hain.

## Hal tak pahuncho

### Example 1: group ke beech khatam hone wali baari

Ek row ki plates, slopes 6 aur 2, phir cut, phir group ki teesri plate ka 1. State mein sum 8 aur 2 rows hain. Cut ke baad sum 9 hai 3 rows par, isliye step 3 leta hai.

**Kyun ye example?** Bachaye hue sum ke bina step 1 / 1 ya 1 / 3 leta, aur dono 3 se bahut door hain.

### Brute force

Plates ki ginti bachao aur har baari mein shuru se train karo. Ek plate ki 5,000 baariyon par ye 5,000 ki jagah 12.5 million plates hain.

### Optimal

`while` ke har chakkar mein ek plate sambhaalo. Uska slope jodo. Group bhar jaaye ya epoch khatam ho to divide karo, clip karo, rate nikaalo, step lo aur sum khaali karo. Epoch khatam ho to validation rows aur patience check karo. Jo variable ek plate se agli tak zinda rehta hai, wo state mein jaata hai.

## Code likho

Input padho, `work` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((plates + k) * plate * d) hai aur extra space O(d) for the state hai.

Aam galti: Bure epochs ki ginti ya khatam hone ka nishaan local variable mein rakhna. Sab theek lagta hai, jab tak cut kisi bure epoch ke baad nahi padta.

**Loop kahin bhi kat sakta hai jab do plates ke beech zinda rehne wali har cheez ka state mein naam ho.**
