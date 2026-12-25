## Samasya

**Aise front aur rear passenger ke pairs gino jo kisi instant par ek hi jagah par hote hain.**

```text
Input   Output
4 5     2
F 0 4
B 0 2
F 3 5
B 5 1
```

Chaar possible pairs me se sirf do ki milne ki position rear row aur front row ke beech padti hai.

## Samasya samjho

- Front passenger second `t` se `t + a` tak aisle me rehta hai.
- Rear passenger position `N + 1` se row `b` tak neeche chalta hai.
- Do rows ke beech aur aakhri instant par milna bhi gina jaata hai.

> **Note:** Ek hi door wale passengers kabhi nahi gine jaate, chahe ek doosre ke theek peeche chale.

## Hal tak pahuncho

### Example 1: 3 rows wali aisle

`N = 3` lo, front passenger time 0 row 3, aur rear passenger time 2 row 1. Milne ki position `(4 + 2) / 2 = 3` hai. Ye 1 se 3 ke andar hai, to wo milte hain, theek jab front wala baithta hai.

**Kyun ye example?** Isse dikhta hai ki walk ka aakhri instant bhi ginta hai.

### Brute force

Har front aur rear pair try karo. Dono taraf 25000 ho to 625 million pairs hain, bahut slow.

### Optimal

Seats ko thodi der bhoolo: dono `x = (N + 1 + t2 - t1) / 2` par milte. Pair tabhi ginta hai jab `b ≤ x ≤ a` ho. Ye `t1 ≤ t2 - 2b + N + 1` aur `t1 + 2a ≥ t2 + N + 1` ke barabar hai. Left sides front passenger ki hain aur right sides rear wale ki. Front passengers ko `t1` se aur rear passengers ko pehle bound se sort karo. Har allowed front passenger ka `t1 + 2a` Fenwick tree me daalo aur jo kaafi bade hain unhe gino.

## Code likho

Input padho, `aislePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-door-boarding-aisle-squeez-run]]

Time complexity O(m log m + m log(N + T)) hai aur extra space O(N + T) hai.

Aam galti: sirf `x ≤ a` check karna aur bhool jaana ki rear passenger pehle hi baith chuka ho sakta hai.

**Pehle milne ka point nikalo, phir har inequality me dono passengers ko alag karo.**
