## Samasya

**Har bunkar aur k ke liye batao ki k alag motifs dekhne ke liye neeche kitni generations chahiye.**

```text
Input     Output
4 2       1
1 2 1 3   2
1 1 2
1 2
1 3
```

Bunkar 1 ka motif 1 hai, agli generation motif 2 jodti hai aur uske baad wali motif 3.

## Samasya samjho

- Generations us bunkar se gini jaati hain jiske baare me poochha hai.
- Motif ek hi baar ginta hai, chahe kitne bhi bunkar jaante hon.
- `-1` matlab poori line me motifs kam hain.

> **Note:** Saare sawaal shuru me pata hain, to kisi bhi order me jawab de sakte hain.

## Hal tak pahuncho

### Example 1: do baar aane wala motif

Founder motif A jaanta hai. Ek student B jaanta hai aur C wale bunkar ko sikhata hai. Doosra student B wale bunkar ko sikhata hai. B pehli baar generation 1 me dikhta hai aur C generation 2 me, to teen motifs ko g = 2 chahiye.

**Kyun ye example?** B ki gehri copy se B ka mark neeche nahi jaana chahiye.

### Brute force

Har sawaal ke liye generations neeche chalo. Lambi chain par ye lagbhag 9·10^8 steps hai.

### Optimal

`v` ki line me motif sirf apni sabse chhoti depth se maayne rakhta hai. Har motif ka ek mark us depth par rakho. Tab jawab k-th mark ki depth minus `v` ki depth hai. Depths par Fenwick tree k-th mark O(log n) me deta hai. Saare bunkaron ke marks ke liye sabse bade student ki line ka data rakho aur sirf baaki lines jodo. Motif pehle se upar dikhe to mark khiskao. Chain khatam hone par uske marks hatao. Har bunkar O(log n) baar judta hai.

## Code likho

Input padho, `generationsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:generations-needed-for-k-motif-run]]

Time complexity O(n log² n + q log n) hai aur extra space O(n + q) hai.

Aam galti: Sabse chhoti depth ke bajaye wo depth rakhna jahan program ne motif pehli baar dekha.

**"k alag cheezein kab poori hongi" ke liye har cheez ka ek mark uski sabse pehli jagah par rakho aur k-th mark poochho.**
