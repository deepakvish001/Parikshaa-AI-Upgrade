## Samasya

**Pehle jhoomar ko doosra banane ke kam se kam swaps batao, ya -1.**

```text
Input             Output
5                 2
1 2 3 4 5
7
1 3 2 -1 -1 5 4
```

Upar ek swap se colour 3 left aata hai. Phir colour 2 wali moti ko apni do motiyon ke liye ek swap chahiye. Total 2.

## Samasya samjho

- Swap poori ladi hilata hai, akeli moti nahi.
- Colour kabhi nahi badalte.
- Bina ladi wali moti par swap bekaar hai.

> **Note:** Colours dohraayein to sirf do children se pata nahi chalta ki kaun si side kahan jaayegi.

## Hal tak pahuncho

### Example 1: children barabar, grandchildren alag

Do ladiyan colour 2 se shuru hoti hain, ek 3 par khatam aur doosri 4 par. Children par seedha aur ulta barabar dikhte hain. Sirf neeche ki motiyan batati hain ki ek choice chalti hai aur doosri nahi.

**Kyun ye example?** Yahan greedy choice ke paas koi aadhaar nahi.

### Brute force

Swap karne wali motiyon ka har set try karke compare karo. Sets har moti par double hote hain, to ye bas chhote jhoomar par chalta hai.

### Optimal

f(a, b) = a ke neeche ke hisse ko b jaisa banane ke kam se kam swaps. Ek khali ho to dono khali hone chahiye. Colour milna chahiye. Phir ya left ko left aur right ko right se milao, ya a par ek swap karke ulta milao. Sasta lo, namumkin ke liye bada number. Jodi (a, b) sirf unke parents ki jodi se aati hai, to same depth ki har jodi ek baar solve hoti hai: zyada se zyada n^2.

## Code likho

Input padho, `fewestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-swaps-to-copy-bead-hang-run]]

Time complexity O(n^2) hai aur extra space O(h), h is the height hai.

Aam galti: children ke colour se faisla karke doosra milan kabhi try na karna.

**Jab paas se dekhkar tay na ho, to dono choice solve karo.**
