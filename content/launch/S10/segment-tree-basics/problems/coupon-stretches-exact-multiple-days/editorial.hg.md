## Samasya

**Records badalte hue range ke andar wale un stretches ko gino jinka total m ka multiple hai.**

```text
Input     Output
4 3 5     3
2 3 4 1   2
2 1 4
1 4 5
2 1 4
```

m = 5 ke saath totals 5, 5 aur 10, 5 ke multiple hain. Chaar dino ka koi aur stretch nahi.

## Samasya samjho

- Type 1 event ek din sudharta hai.
- Sawaal un stretches ko ginta hai jo poore `l` se `r` ke andar hain.
- Alag jagah ka same total alag gina jaata hai.

> **Note:** Fixed array ke liye barabar remainder wale running totals kaafi hain, par yahan range aur values badalti hain, to ye jaankari blocks me rakhte hain.

## Hal tak pahuncho

### Example 1: do halves

m = 4, left din 1, 3 aur right din 2, 2 lo. Left me sirf 1+3 exact hai. Right me sirf 2+2. Beech paar: left ke suffixes 3 (remainder 3) aur 4 (remainder 0) hain. Right ke prefixes 2 aur 4, remainders 2 aur 0. 0 ke saath 0 judta hai, ek stretch, poora 8. Remainder 3 ko remainder 1 wala prefix chahiye, jo nahi hai. Total 3.

**Kyun ye example?** Isse stretch ki teeno jagah dikhti hain.

### Brute force

Range ke har din se stretch badhao: ek bade sawaal par karib 20 crore steps.

### Optimal

Do halves wale block ka stretch left me, right me, ya beech paar hota hai. Paar karne wala stretch left ka suffix plus right ka prefix hai, to unke remainders ka jod mod m 0 hota hai. Har node me count, total mod m, aur har remainder ke prefixes aur suffixes ki ginti rakho. Jude node ke prefixes left wale hain, aur right wale left total se khiske hue. Suffixes doosri taraf se aise hi. Sawaal dhakne wale nodes left se right chalta hai aur use sirf count aur suffix table chahiye.

## Code likho

Input padho, `couponStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coupon-stretches-exact-multipl-run]]

Time complexity O((n + q · log n) · m) hai aur extra space O(n · m) hai.

Aam galti: beech paar barabar remainders jodna. Barabar remainders ek start ke running totals ke liye hain, suffix aur prefix ke liye nahi.

**Jo jodi beech paar karti hai, uske liye node me dono ends ka chhota summary rakho.**
