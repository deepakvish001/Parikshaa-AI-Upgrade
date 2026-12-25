## Samasya

**Har proposal ke liye wo purani sadkein gino jo x aur y ko jodne wali tunnel ke baad bhi a aur b ke beech zaroori rehti hain.**

```text
Input     Output
6 6 3     1
1 2       2
2 3       1
3 1
3 4
4 5
5 6
1 6 4 6
2 5 1 3
1 6 2 5
```

Triangle 1-2-3 me ghoomne ke do raaste hain. 3 se 6 tak ki line bridges se bani hai, aur har tunnel apne siron ke beech wale bridges hatati hai.

## Samasya samjho

- Jo sadak dono taraf chalani hi padti hai wo `a` aur `b` ke beech ka bridge hai: bridge na ho to do routes use share karne se bach sakte hain.
- Tunnel sirf proposal hai, isliye input ki har line purane map par hi jawab paati hai.
- Nayi tunnel jawab me kabhi nahi gini jaati.

> **Note:** Har zaroori sadak gin lene ke baad aise do routes chune ja sakte hain jo theek inhi sadkon ko share karein aur kisi ko nahi.

## Hal tak pahuncho

### Example 1: ek tunnel jo side me nikalti hai

Line 1-2-3-4 aur ek side sadak 3-5 lo, trip 1 se 4. 2 se 5 wali tunnel 2-3 aur 3-5 par loop banati hai. Trip par sirf 2-3 hai, to jawab 3 - 1 = 2.

**Kyun ye example?** Tunnel ke path ka ek hissa trip se bahar jaata hai, isliye sirf common hissa ghatana hai.

### Brute force

Har proposal ke liye har sadak band karke dobara search karo. 15000 proposals par ye namumkin hai, aur har proposal par ek search bhi bahut slow hai.

### Optimal

Low-link values se bridges ek baar nikaalo. Search-tree sadak ki length 1 rakho agar wo bridge hai, warna 0. Tab do gaon ki doori unke beech ke bridges ki ginti hai. Tunnel `x` se `y` wale path ke saath loop banati hai, to wo bridges ab bridge nahi rehte. Jawab `a` se `b` ki doori minus dono paths ka common hissa hai. Tree me ye common length `d(a,b) + d(x,y)` minus `d(a,x) + d(b,y)` aur `d(a,y) + d(b,x)` me se chhota, iska aadha hai, ya negative ho to 0. Har doori ke liye ek lowest common ancestor chahiye, heavy paths ya jumping tables se.

## Code likho

Input padho, `doubledRoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roads-driven-twice-after-one-n-run]]

Time complexity O((n + m) + q log n) hai aur extra space O(n + m) hai.

Aam galti: poora tunnel path ghata dena, ya siron ki sirf ek jodi try karna.

**Do tree paths ka overlap distances ka ek formula hai.**
