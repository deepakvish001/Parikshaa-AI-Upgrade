## Samasya

**Wo minute batao jab saare substations on hon, ya batao ki aisa kabhi nahi hoga.**

```text
Input       Output
5 4         13
3 2 6 4 5
1 2
1 3
2 4
3 4
```

Substation 4, 2 ka intezaar karta hai jo 5 par on hai, aur 3 ka jo 9 par on hai. Wo 9 par shuru hota hai aur 4 minute leta hai, to grid 13 par ready hai.

## Samasya samjho

- Rule `u v`, `u` se `v` ki taraf ek edge hai.
- Substation apne intezaar walon ke sabse bade finish minute par shuru hota hai.
- Edges ka circle ho to `-1`.

> **Note:** Bahut substations saath saath chalu hote hain, isliye alag branches ke time kabhi nahi judte. Intezaar ki sirf ek chain jawab tay karti hai.

## Hal tak pahuncho

### Example 1: bahut alag speed wale do feeders

Times 2, 8 aur 1 lo, rules 1 3 aur 2 3. Substations 1 aur 2 turant shuru hokar 2 aur 8 par on hote hain. Substation 3 ko dono ka intezaar hai, to wo 8 par shuru hokar 9 par on hota hai. Jawab 9 hai, 11 nahi.

**Kyun ye example?** Ye feeders ke maximum aur unke jod ka fark dikhata hai.

### Brute force

Har rule baar baar lagao jab tak koi finish minute badle. Ulti likhi 30000 ki chain me 30000 rules ke 30000 rounds lagte hain.

### Optimal

Gino ki har substation me kitne rules aate hain. Count 0 walon ko queue me daalo. Ek nikalo, finish = start + time karo, ye minute aage sabko do aur unka count ghatao. Jiska count 0 ho wo queue me aata hai. Agar `n` se kam aaye, to circle hai.

## Code likho

Input padho, `gridReady` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:substations-switch-on-last-min-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: circle check bhool jana, jisse kabhi chalu na hone wale grid ka bhi ek number print ho jata hai.

**Bina circle wale graph me sabse lambi chain batati hai ki sab kab khatam hoga.**
