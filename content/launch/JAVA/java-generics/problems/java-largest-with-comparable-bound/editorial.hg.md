## Samasya

**Kaunsa ek method kisi bhi order ho sakne wali list mein largest se neeche ka best item dhoondta hai?**

```text
Input        Output
2            40
N 5          ravi 50 40
40
75
12
75
40
I 3
ravi 50 40
asha 50 30
dev 50 40
```

Pehli list mein `75` do baar hai aur dono largest hain, to runner-up `40` hai. Doosri list mein runs barabar hain to balls faisla karti hain: `30` balls `40` se behtar hai.

## Samasya samjho

- Bound `compareTo` method ka vaada karta hai, isliye method ke andar use call kar sakte hain.
- `? super T` parent class ke liye likha `compareTo` bhi accept karta hai, jaise `TailInnings` mein.
- Barabar ka matlab `compareTo` ka `0` return karna hai, na `==` aur na same naam.

> **Note:** sorted list ka doosra item galat hai, kyunki largest repeat ho sakta hai.

## Hal tak pahuncho

### Example 1: badhta aur phir repeat hota

`3 8 5 8 5` lo. `3` ke baad best `3` hai. `8` usse bada hai, to runner-up `3` aur best `8`. `5` best se chhota aur `3` se bada hai, to runner-up `5`. Agla `8` best ke barabar hai, kuch nahi badalta. Aakhri `5` runner-up se bada nahi, to pehla `5` hi rehta hai.

**Kyun ye example?** isme naya best, repeat hota largest aur repeat hota runner-up teeno hain.

### Brute force

Largest dhoondo, phir har chhote item ke liye check karo ki koi aur chhota item usse bada to nahi. Sahi hai, par bees hazaar items par karodon comparisons hote hain.

### Optimal

Ek pass kaafi hai. `best` aur `second` rakho. Strictly bada item `best` ko `second` mein bhej deta hai. Dono ke strictly beech ka item `second` ko badalta hai. Baaki sab ignore hota hai, isliye barabar items mein pehla rehta hai. Signature zaroori hai: `T extends Comparable<T>` ke saath `List<TailInnings>` wali call compile nahi hoti, kyunki `TailInnings` `Innings` se compare hota hai, khud se nahi.

## Code likho

Input padho, `runnerUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: `compareTo(...) == 1` check karna; `Integer` ittefaq se `1` deta hai, par `String` letters ka faasla deta hai.

**Type ko utne se bound karo jo uspar call karna hai, aur `compareTo` ke sirf sign par bharosa karo.**
