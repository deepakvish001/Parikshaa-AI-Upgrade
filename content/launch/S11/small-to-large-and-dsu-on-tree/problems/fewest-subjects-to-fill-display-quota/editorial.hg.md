## Samasya

**Har branch ke liye sabse kam subjects batao jinki area wali kitaabein uske quota tak pahunchein.**

```text
Input       Output
5           2 1 1 1 -1
1 1 2 2
1 2 1 2 2
5 3 1 1 2
```

Branch 1 ke paas subject 2 ki teen aur subject 1 ki do kitaabein hain. Quota 5 ke liye dono chahiye. Branch 5 ke paas ek kitaab hai par do chahiye, to -1.

## Samasya samjho

- `v` ka area uska poora subtree hai.
- Subject chunne par area ki uski saari kitaabein milti hain.
- Har branch ka jawab alag hai.

> **Note:** Sabse acchi choice hamesha bade subjects pehle hai. Isliye sirf counts ki list matter karti hai, naam nahi.

## Hal tak pahuncho

### Example 1: size ke hisaab se counts

Maano area ke counts 4, 2, 2, 1 hain aur quota 7 hai. 4 lo, phir ek 2, phir doosra 2: total 8, 7 se paar, to jawab 3. Count 2 wale dono subjects poore lena zaroori nahi: quota 5 par jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki aakhri frequency aksar aadhi hi lagti hai.

### Brute force

Har area ko dobara gino aur counts sort karo. 45000 branches ki lambi line me ye lagbhag 10^9 steps hain.

### Optimal

Sabse bade subtree wale child ke counts rakho aur baaki subtrees dobara jodo. Har branch lagbhag `log n` baar se zyada nahi judti. Frequency par Fenwick tree banao, badi pehle, jisme har frequency ke subjects aur kitaabein hon. Jab tak kitaabein quota se kam hain, neeche utro. Agli frequency `f` baaki dega, to bachi kitaabon ko `f` se bhaag do aur upar round karo.

## Code likho

Input padho, `minSubjects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-subjects-to-fill-displa-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: aakhri frequency ke saare subjects le lena, ya bhaag ko neeche round karna.

**Heavy child ke counts rakho, aur subjects ke bajay frequencies par search karo.**
