## Samasya

**Saare kaam khatam hone me kitne din lagte hain, jab har kaam kuch doosron ka intezaar karta hai.**

```text
Input     Output
4 4       7
4 3 2 1
3 1
3 2
1 4
2 4
```

Kaam 3 din 2 par khatam hota hai. Kaam 1 aur 2 tab shuru hokar 6 aur 5 par khatam hote hain. Kaam 4 ko dono ka intezaar hai, to 6 par shuru aur 7 par khatam.

## Samasya samjho

- Niyam `a b` ka matlab: kaam `b`, kaam `a` poora hone se pehle shuru nahi ho sakta.
- Jo kaam ek doosre ka intezaar nahi karte, wo saath chalte hain.
- Jawab saare kaamon me sabse der wala end hai.

> **Note:** Kaam ke number order ke baare me kuch nahi batate. Kaam bade number wale kaam ka intezaar kar sakta hai.

## Hal tak pahuncho

### Example 1: ek kaam tak do raaste

Din 2, 5, 1 lo aur niyam 1 3 aur 2 3. Kaam 1 aur 2, 0 par shuru hokar 2 aur 5 par khatam hote hain. Kaam 3 dono me se baad wale time 5 par shuru hota hai aur 6 par khatam.

**Kyun ye example?** Intezaar wale do kaam alag time par khatam hote hain, to dikhta hai ki dheema wala start tay karta hai.

### Brute force

Saare niyamon par ghoomo aur jahan niyam toote wahan start aage karo, jab tak poore chakkar me kuch na badle. Ulti list wali chain me 100000 niyamon ke karib 100000 chakkar lagte hain.

### Optimal

Kaam ka end sirf pehle wale kaamon ke end par tika hai. To kaamon ko topological order me lo: har kaam ke adhoore intezaar gino, aur ginti 0 hote hi use queue me daalo. Jab kaam `u` queue se nikle tab uska start pakka hai, end `start[u] + d[u]` hai, aur uska intezaar karne wala har kaam is end ke saath maximum leta hai. Jawab sabse bada end hai, yaani niyamon ke graph ka sabse bhaari path.

## Code likho

Input padho, `finishDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-jobs-earliest-finish-da-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: kaamon ko number ke order me lena, ya maximum lene ke bajaye start ko overwrite karna.

**Circle na ho to longest path topological order me har edge par ek maximum hai.**
