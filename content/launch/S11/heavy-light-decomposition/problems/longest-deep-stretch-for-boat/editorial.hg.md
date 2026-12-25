## Samasya

**Har query ke liye raaste par kam se kam d gehri lagataar naharon ka sabse lamba run batao.**

```text
Input       Output
6 5         1
1 1 2 2 3   1
5 3 6 1 4   2
5 6 4       0
5 4 2       0
1 6 2
6 6 1
3 6 5
```

5 se 6 tak raaste ki gehrai 1, 5, 3, 4 hai. d = 4 par 1 aur 3 todte hain, to 1-1 ke do run bachte hain.

## Samasya samjho

- `depth[i]` `i` se `parent[i]` wali nahar ki hai.
- Run ki naharein raaste par ek ke baad ek honi chahiye.
- `u = v` ho to koi nahar nahi aur jawab `0`.

> **Note:** Gehrai kabhi nahi badalti. Sirf naav badalti hai, isliye jawab dene ka kram apni marzi ka hai.

## Hal tak pahuncho

### Example 1: sabse upar mudne wala run

1 ke neeche junctions 2 aur 3, 2 ke neeche junction 4 lo; 2, 3 aur 4 wali naharon ki gehrai 7, 2, 7. 4 se 3 tak gehrai 7, 7, 2 hai. d = 5 par jawab 2. d = 2 par poora raasta chalta hai aur jawab 3.

**Kyun ye example?** Ek hi raasta alag naavon ke liye alag jawab deta hai.

### Brute force

Har raaste par chalkar chalta run gino. Raaste me 30000 naharein ho sakti hain aur 30000 queries hain.

### Optimal

Ek fixed d ke liye har nahar achhi ya kharab hai, aur segment tree blocks jod sakta hai agar har block apni lambai, shuru ka achha run, aakhir ka run aur andar ka best rakhe. Jude hue do blocks ka best pehle ke aakhri run aur doosre ke shuru wale run ka jod bhi ho sakta hai. Queries ko d ke bade se chhote kram me sort karo. Query se pehle d ya zyada gehri saari naharein on karo; har nahar ek hi baar on hoti hai. Phir raaste ke chain blocks safar ke kram me lo aur sirf chalta aakhri run aur best saath rakho. Upar jaate waqt block ulta chalta hai, to uske shuru aur aakhir ke run swap hote hain. Sabse upar wale junction ki apni nahar raaste par nahi hai.

## Code likho

Input padho, `longestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-deep-stretch-for-boat-run]]

Time complexity O((n + q log n) · log n) hai aur extra space O(n + q) hai.

Aam galti: har chain block ko akela dekhna, jisse chain badalne par run kat jaata hai.

**Jab queries ke beech sirf ek threshold badle, to unhe sort karo aur cheezein ek baar jodo.**
