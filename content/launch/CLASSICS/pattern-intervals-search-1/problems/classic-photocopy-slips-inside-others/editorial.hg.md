## Samasya

**Wo parchiyan batao jo kisi doosri parchi ke andar nahi hain, same waali ki ek copy.**

```text
Input   Output
6       3
4 9     1 8
5 7     4 9
2 3     6 12
1 8
6 12
7 11
```

Parchiyan 2-3 aur 5-7, 1-8 ke andar hain, aur 7-11, 6-12 ke andar. To 1-8, 4-9 aur 6-12 bachti hain.

## Samasya samjho

- Parchi doosri ko tab dhakti hai jab wo baad me shuru na ho aur pehle khatam na ho.
- Overlap ka matlab dhakna nahi: 4-9 aur 6-12 dono bachti hain.
- Bachi parchiyan pehle page ke kram me print hoti hain.

> **Note:** Bilkul same parchiyan ek doosre ko dhakti hain, aur unme se theek ek print hoti hai.

## Hal tak pahuncho

### Example 1: do parchiyan jinka pehla page same hai

Parchiyan (3, 7), (3, 11), (5, 9), (8, 14) lo. Sort karne par (3, 11), (3, 7), (5, 9), (8, 14). Pehli bachti hai aur sabse door page 11 hai. Agli do 7 aur 9 par khatam hoti hain, to dono hatti hain. Aakhri 14 par khatam hoti hai, 11 se aage, to wo bachti hai.

**Kyun ye example?** Isme same pehle page hain aur ek parchi aisi se dhaki hai jo sorted list me uski padosi nahi.

### Brute force

Har parchi ko har doosri parchi se milao. 30000 parchiyon par ye 900 million checks tak hain.

### Optimal

Pehle page se sort karne ke baad current parchi ko dhak sakne wali har parchi usse pehle khadi hai. Same pehle page par lambi pehle aati hai, to wo bhi pehle hai. Pehle wali parchi current ko theek tab dhakti hai jab wo pehle khatam na ho. Isliye sirf sabse door wala aakhri page matter karta hai. Current ka aakhri page usse aage ho to rakho aur update karo, warna hata do. Ek scan kaafi hai.

## Code likho

Input padho, `keptSlips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-photocopy-slips-inside-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same pehle page par chhoti parchi ko aage rakhna, jisse agli se dhakne wali parchi bach jaati hai.

**Start badhta, end ghatta, phir sabse door wale end par nazar rakho.**
