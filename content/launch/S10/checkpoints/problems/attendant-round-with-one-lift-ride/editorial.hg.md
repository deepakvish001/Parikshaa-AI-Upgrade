## Samasya

**Har possible desk ke liye saari waiting places dekhne ke sabse kam steps batao, jab visited jagah par ek free lift ride mil sakti hai.**

```text
Input   Output
6 2     4 3 3 3 3 4
1 2
2 3
2 4
4 5
4 6
3 5
```

Desk `1` ke liye chaar corridors zaroori hain. Desk se do paths, `3` tak aur `5` tak, chaaron ko cover karte hain, to wo 8 - 4 = 4 steps chalta hai.

## Samasya samjho

- Sirf wahi corridors zaroori hain jo desk aur kisi waiting jagah ke beech hain.
- Zaroori corridor do baar chalna padta hai, agar us se wapas aana ho.
- Lift se ek aur branch se wapas aane ki zaroorat nahi rehti.

> **Note:** Jawab har desk ke liye chahiye, to har desk ke liye kaam naye sire se nahi kar sakte.

## Hal tak pahuncho

### Example 1: teen corridors ke beech me desk

Ek centre lo jo teen waiting places se juda hai, aur desk centre par. Teeno corridors zaroori hain. Wo pehli jagah jaata hai aur lift se wapas aata hai, phir doosri jagah jaata hai, centre tak chalkar lautta hai aur teesri jagah jaata hai. Ye 1 + 1 + 1 + 1 = 4 steps hain, yaani 6 - 2.

**Kyun ye example?** Isse dikhta hai ki lift ek branch bachati hai aur round ka end ek aur.

### Brute force

Har desk ke liye position, visited places ka set aur lift use hui ya nahi, in par search karo. Sets har jagah ke saath double hote hain, to sirf chhote trees chalte hain.

### Optimal

Maano `S` zaroori corridors hain. Desk se do paths par jo corridor hai uska ek return bachta hai, to jawab `2·S - U` hai, jahan `U` aise do paths ka sabse bada union hai. `S` waiting places ko jodne wale subtree ka size plus desk se us tak ki doori hai. `U` ke liye ek path sabse door wali waiting jagah par jaata hai, jo unke diameter ka end `a` hai. Doosre end `b` ke saath union `(d(s,a) + d(s,b) + d(a,b)) / 2` hai. Har `s` ke liye best `b` wo sabse door target hai jab `b` par extra length `d(a,b)` ho, jo phir do diameter ends aur BFS se milta hai.

## Code likho

Input padho, `leastWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:attendant-round-with-one-lift-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: doosra path diameter ke doosre end par hi bhejna. Koi side branch zyada jod sakti hai.

**Jo walk wapas nahi aata wo apne aakhri path ki length bachata hai, aur har free jump ek aur path bachata hai.**
