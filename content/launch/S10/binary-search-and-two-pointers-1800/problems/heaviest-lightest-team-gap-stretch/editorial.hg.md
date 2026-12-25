## Samasya

**Sabse lamba tukda batao jisme `t` sabse bhaari boriyan `t` sabse halki se zyada se zyada `d` bhaari hon.**

```text
Input       Output
5 2 5       3
4 5 9 3 4
```

`4 5 9` me 9 + 5 banaam 4 + 5, fark 5. 3 jodne par 14 banaam 7, fark 7. To 4 boriyon ka koi tukda nahi chalta aur jawab 3 hai.

## Samasya samjho

- Dono group me theek `t` boriyan hain aur boriyan saanjhi ho sakti hain.
- Theek `t` boriyon wale tukde ka fark 0 hai.
- Bori jodne se bhaari total ghatta nahi aur halka total badhta nahi.

> **Note:** Isi aakhri baat se baayan sira sirf aage jaata hai.

## Hal tak pahuncho

### Example 1: ek wazan ki kai copies

Wazan `2 2 2 8` aur `t` = 2. Do halki ka jod 4. Do bhaari: 8 aur ek 2, total 10. Fark 6.

**Kyun ye example?** Jab wazan ki copies hon, to sirf utni hi leni hain jitni chahiye.

### Brute force

Har tukde ko sort karke dono sire jodo. 30000 boriyon par ye crore bhar se kahin zyada sorts hain.

### Optimal

Daayan sira khiskao, aur jab tak window me `t` se zyada boriyan hain aur wo unfair hai, baayein se hatao. Wazan par do Fenwick trees ginti aur total rakhte hain. Upar ke step se neeche utarne par `c` sabse halki ka jod milta hai: jab tak node ki ginti `c` se kam hai poora node lo, phir baaki pahunchi value par jodo. Bhaari total = window total minus `len − t` halki.

## Code likho

Input padho, `longestFair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-lightest-team-gap-str-run]]

Time complexity O(n log M), M is the largest weight hai aur extra space O(M) hai.

Aam galti: seema wale wazan ki har copy jodna, ya 32 bit totals.

**Ek descent sorted window ke dono sire de deta hai.**
