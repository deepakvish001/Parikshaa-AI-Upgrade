## Samasya

**Har jode `(x, y)` ke liye gino ki `x` ki ek line aur uske baad `y` ki ek line kitne tareekon se chuni ja sakti hai.**

```text
Input         Output
6 3           5
1 2 1 2 2 1   3
1 2           0
1 1
3 1
```

Customer 1 ki line 1 ke baad customer 2 ki teen lines hain, line 3 ke baad do aur line 6 ke baad koi nahi, total 5.

## Samasya samjho

- Kram maayne rakhta hai: `(x, y)` aur `(y, x)` alag sawal hain.
- `x = y` ho aur `k` lines hon, to jawab `k(k-1)/2` hai.
- Jis number ki koi line nahi, uska jawab 0 hai.

> **Note:** Kaam sirf alag alag jodon par karna padta hai.

## Hal tak pahuncho

### Example 1: ek lambi list aur ek chhoti

Maano `x` lines 2, 5, 7, 9 par hai aur `y` line 6 par. Chhoti list `y` ki hai. Line 6 se pehle `x` ki do lines hain, to jawab 2 aur ek binary search kaafi thi.

**Kyun ye example?** Isse dikhta hai ki lambi list par kabhi chalte nahi, sirf dhoondte hain.

### Brute force

Har sawal ke liye poora register padho: `40000 · 40000 = 1.6·10^9` steps.

### Optimal

Har customer ke line numbers rakho. Do me se chhoti list par chalo aur badi me binary search karo. Har jawab yaad rakho. Sawal ka kharch chhoti lambai hai. Jiski `s` se zyada lines hain wo busy hai; aise `n/s` se zyada nahi ho sakte. Shaant customer wala joda `s` tak ka hai, aur do busy walon ke jode kam hain, to total karib `n·sqrt(q)` guna ek logarithm hai.

## Code likho

Input padho, `countBefore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:register-pairs-one-before-othe-run]]

Time complexity O(n · sqrt(q) · log n) hai aur extra space O(n + q) hai.

Aam galti: dono lists par chalna, dohraye sawal yaad na rakhna, ya `(x, y)` aur `(y, x)` ko ek maanna.

**Jab kharch list ke size par ho, to chhoti par chalo, jawab yaad rakho, aur gino ki badi lists kitni kam ho sakti hain.**
