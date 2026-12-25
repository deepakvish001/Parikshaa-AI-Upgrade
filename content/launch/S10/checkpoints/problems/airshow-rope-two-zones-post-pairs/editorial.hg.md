## Samasya

**Posts ke wo ordered pairs gino jinki rassi dono taraf kaafi area chhodti hai.**

```text
Input   Output
4 3 3   4
0 0
2 0
2 2
0 2
```

Square par padosi posts ki rassi fence par hi hoti hai. Dono diagonals use aadha-aadha kaatte hain, aur dono directions gine jaate hain, to jawab 4 hai.

## Samasya samjho

- Pair ordered hai: aircraft part `i` se `j` tak counter-clockwise jaata hai.
- Integer kono wale polygon ke area ka double integer hota hai, to decimals nahi chahiye.
- Values lagbhag 8 · 10^12 tak jaati hain, 32 bits se bahar.

> **Note:** Public ki zaroorat ek upper limit ban jaati hai: aircraft part zyada se zyada poora area minus `Q` ho sakta hai.

## Hal tak pahuncho

### Example 1: chaar posts wala ek lamba ground

Posts (0,0), (3,0), (1,2), (0,2) lo. Poore area ka double 8 hai. Part 1, 2, 3 ka 6 hai aur part 3, 4, 1 ka 2. Part 2, 3, 4 ka 4 hai aur part 4, 1, 2 ka 6. P = 1 aur Q = 5 ho to aircraft part 1 se 3 tak ho sakta hai, isliye sirf 2 wala part chalta hai.

**Kyun ye example?** Ek hi rassi ek direction me sahi hai aur doosri me galat.

### Brute force

Har pair try karo aur ghoomte hue area jodo. Sabse bade size par 1.6 billion ordered pairs hain, bahut zyada.

### Optimal

Fixed `i` ke liye `j` ko aage badhane se area sirf badhta hai, kyunki ground convex hai. Isliye sahi `j` ek tukda hain, pehle jahan area kam se kam `P` ho se aakhri jahan area zyada se zyada `total - Q` ho. Do baar likhi post list par cross products ke prefix sums area O(1) me dete hain. `i` aage badhe to `j` par khatam hone wala har part chhota hota hai, isliye tukde ke dono sire sirf aage jaate hain. Dono pointers kul O(n) steps lete hain.

## Code likho

Input padho, `countRopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:airshow-rope-two-zones-post-pa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `j` ko post `n` par rok dena, to aakhri post paar karne wale parts kho jaate hain.

**Convex border par area arc ke saath badhta hai, isliye pointers uske peeche chal sakte hain.**
