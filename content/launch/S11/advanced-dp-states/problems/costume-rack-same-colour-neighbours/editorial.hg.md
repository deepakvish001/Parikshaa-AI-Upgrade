## Samasya

**Rang wale costumes ki rows gino jinme theek `k` padosi jode same rang ke hon.**

```text
Input   Output
2 0     2
2 2
```

Do rang, dono ke do costumes, to unhe baari baari aana padta hai, aur shuruaat ke do tareeke hain.

## Samasya samjho

- Rang `i` ke `a[i]` costumes ek jaise hain.
- Teen same costumes ki lagataar line me do twin pairs hote hain.
- Jawab modulo `1000000007` lena hai.

> **Note:** Agar `k` costumes ki ginti minus rangon ki ginti se bada ho, to jawab 0 hai.

## Hal tak pahuncho

### Example 1: row me insert karna

Row AA me teen gaps hain, aur beech wala ek twin pair ke andar hai. Ek B jodo. Beech me daalo to ABA banta hai aur pair toot jaata hai. Kisi sire par daalo to pair bacha rehta hai. To ek tareeke me 0 twin pairs aur do tareekon me 1 hai.

**Kyun ye example?** Isse dikhta hai ki naya block ginti do tarah se badalta hai: uske andar ke pairs aur jo pair wo todta hai.

### Brute force

Har row ek ek costume lagakar banao. 300 costumes par rows ki ginti me sainkdon digits hote hain.

### Optimal

Rang ek ek karke jodo. Poori row zaroori nahi, sirf uski length aur twin pairs ki ginti `s`. Naye `c` costumes ko `b` blocks me kaato, `C(c−1, b−1)` tareekon se. Har block alag gap me jaata hai taaki blocks jud na jaayein. Un gaps me se `j` gaps pairs ke andar wale `s` gaps se chuno aur `b − j` baaki gaps se. Pairs ki nayi ginti `s − j + (c − b)` hai. Length bas `c` badhti hai, to table chhoti rehti hai.

## Code likho

Input padho, `countRacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:costume-rack-same-colour-neigh-run]]

Time complexity O(n^3) in the worst case hai aur extra space O(n^2) hai.

Aam galti: Do blocks ko ek gap me daalne dena, jisse ek hi row kai baar gin li jaati hai.

**Poora group ek saath daalo, aur state me sirf wo rakho jo aage ka insertion dekh sakta hai.**
