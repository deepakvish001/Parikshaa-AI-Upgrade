## Samasya

**Zyada se zyada `k` files waive karo taaki sabse bada fine sabse chhota ho.**

```text
Input   Output
3 1     3
4 4 2
3 3 5
3 5 3
```

Pehli file waive karne par sirf teesri file late hai, ek minute, rate 3.

## Samasya samjho

- Jawab sabse bada ek fine hai, total nahi.
- Waive ki hui file desk ka koi time nahi leti.
- Due minute par theek khatam hui file ka fine nahi hota.

> **Note:** Kaunsi files waive karni hain aur order kya ho, ye dono saath mushkil hain. Fine ki limit inhe alag kar deti hai.

## Hal tak pahuncho

### Example 1: limit 2

Files `(3, 3, 1)`, `(5, 4, 1)`, `(2, 6, 2)` aur limit `X = 2` lo. Aakhri minute 5, 6 aur 7 hain. Pehli file se kaam 3 hota hai, theek. Doosri se 8, jo 6 se zyada hai, to sabse lambi yaani doosri waive hoti hai aur kaam phir 3. Teesri se 5, theek. To limit 2 par ek waiver chahiye.

**Kyun ye example?** Limit todne wali file hamesha nayi nahi hoti, isliye sabse lambi dhoondhni padti hai.

### Brute force

Waive ki har set try karo. 20000 files par sets bahut zyada hain.

### Optimal

Fine limit `X` par file `i` ko `d[i] + floor(X / w[i])` tak khatam hona hai. To har limit seedha deadline wala sawaal hai, aur badi limit me kabhi zyada waivers nahi lagte: `X` par binary search. Ek limit ke liye files aakhri minute ke order me lo aur max-heap me daalo. Jab total kaam current aakhri minute paar kare, sabse lambi file hatao. Ek hi file hatti hai, kam se kam, aur baaki ke liye sabse zyada time bachta hai.

## Code likho

Input padho, `smallestWorstFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-worst-late-fine-with-run]]

Time complexity O(n log n · log A), A is the largest possible fine hai aur extra space O(n) hai.

Aam galti: sabse zyada rate wali files pehle waive karna. High rate wali chhoti urgent file rakhna sasta hai.

**Sabse badi penalty chhoti karni ho to penalty tay karo aur use deadlines me badlo.**
