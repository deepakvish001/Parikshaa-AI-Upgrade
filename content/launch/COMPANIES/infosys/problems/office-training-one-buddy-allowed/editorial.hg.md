## Samasya

**Tree me aise log chuno ki har chune hue ka zyada se zyada ek chuna padosi ho, aur value sabse zyada ho.**

```text
Input     Output
4         15
5 5 1 5
1 2 3
```

Chaar log ek line me hain, values 5, 5, 1, 5. Person 1, 2 aur 4 se 15 milta hai. Person 3 jodne par 2, 3 aur 4 jud jaate.

## Samasya samjho

- Link sirf manager aur direct report ke beech hota hai.
- Do linked log saath ja sakte hain, par kisi ka doosra chuna link nahi ho sakta.
- Values badi hain, to total ke liye 64 bit chahiye.

> **Note:** Manager ka number hamesha report se chhota hai, to n se 1 tak chalne par reports pehle poore hote hain.

## Hal tak pahuncho

### Example 1: ek chhoti line

Teen ki line lo, sab 10 ke. Person 3: out 0, alone 10. Person 2: out 10, alone 10, pair 20. Person 1 head hai: out 20, alone 10 + 10 = 20, aur pair 20 + (10 - 10) = 20. Jawab 20 hai.

**Kyun ye example?** Dikhta hai ki teen ki chain, jiski value 30 hoti, kabhi nahi ginti.

### Brute force

Har set aazmao. 50000 logon par ye kisi bhi time limit se bahut bahar hai.

### Optimal

Har person ki teen values rakho: nahi chuna, bina chune report ke chuna, aur ek report ke saath chuna. Nahi chuna me har report ki teeno me se best judti hai. Akele chune me reports ki "nahi chuna" judti hai. Ek ke saath me akele wali value lo aur theek ek report ko "nahi chuna" se "akela chuna" me badlo, sabse bada fark lekar, chahe fark negative ho.

## Code likho

Input padho, `bestBatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-training-one-buddy-allo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Partner report ka apna chuna report hone dena. Tab teen log ki chain ban jaati hai.

**Jab niyam padosiyon ko seemit kare, to use hue padosiyon ki ginti state me rakho.**
