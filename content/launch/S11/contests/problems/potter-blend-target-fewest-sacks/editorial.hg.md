## Samasya

**Sabse kam boriyan batao jinka weighted average theek wanted jodi ho, ya batao ki aisi koi nahi.**

```text
Input   Output
4 2 2   3
0 0
5 1
1 5
6 2
```

(2, 2) se dekho to chaaron boriyan chaar alag dishaon me hain. Koi do ulti nahi, to do boriyan kaafi nahi. Dishayein poora chakkar lagati hain, to teen kaafi hain.

## Samasya samjho

- Bori ek point hai, aur blend points ka weighted average.
- Ek bori tabhi chalti hai jab wo wanted point ke barabar ho.
- Saare mumkin blends points ke bahari ghere ke andar ka area hain.

> **Note:** Blend mumkin ho to teen boriyan hamesha kaafi hain, kyunki aisa area triangles me bat jaata hai.

## Hal tak pahuncho

### Example 1: beech se guzarti jodi

Wanted point (5, 5) aur boriyan (0, 0), (10, 0), (10, 10), (0, 10), (6, 6) lo. (0, 0) aur (6, 6) ki dishayein theek ulti hain, to do boriyan kaafi hain, chaahe wo jodi ghere ki side nahi hai.

**Kyun ye example?** Isse dikhta hai ki sirf ghere ki sides dekhna kaafi nahi.

### Brute force

Saari boriyan, saari jodiyan aur saari teekdiyan exact tests se aazmao. 40000 boriyon ke liye teekdiyan bahut zyada hain.

### Optimal

Wanted point ko origin par le jao. Har disha ek baar rakho. Zero vector ho to 1. Kisi disha ki theek ulti bhi maujood ho to 2. Warna dishaon ko cross product se angle ke kram me sort karo. Agar ek disha se agli tak koi kadam 180 degree ya zyada hai, to saari boriyan ek taraf hain aur jawab -1 hai. Har kadam chhota ho to origin andar hai aur jawab 3 hai.

## Code likho

Input padho, `fewestSacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:potter-blend-target-fewest-sac-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: floating angles use karna. Do dishaon ka fark rounding error se chhota ho sakta hai, phir bhi wo ulti nahi hoti.

**Plane me teen points hamesha kaafi hain; ek, do ya teen ka faisla target se dekh kar karo.**
