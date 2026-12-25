## Samasya

**Har lohar ki ek recipe chuno taaki koi auzaar share na ho aur sabse dheemi recipe jitni ho sake utni tez ho.**

```text
Input   Output
3 3     4
5 1 1
2 1 2
3 1 1
7 1 3
4 1 3
6 1 2
```

4 ghante ka din recipes B, A aur A se banta hai, jo auzaar 2, 1 aur 3 lete hain. 3 ghante ke din me lohar 3 ke paas kuch nahi, to jawab 4 hai.

## Samasya samjho

- Har lohar ka ek haan ya na wala chunaav hai.
- `T` lambai ka din har `T` se lambi recipe ko band karta hai.
- Ek auzaar kai recipes me ho sakta hai, par chuni hui me zyada se zyada ek me.

> **Note:** Agar `T` ghante ka din chalta hai, to har lamba din bhi chalta hai.

## Hal tak pahuncho

### Example 1: ek auzaar par chain

Ek auzaar recipes p, q aur r me hai. Helper `u` banao, jo sach hai agar p ya q chuni gayi. q, p ko rokti hai, aur r, `u` ko. To r aur p bina seedhe rule ke takraate hain.

**Kyun ye example?** Jo auzaar 10000 recipes me ho uske 5 crore jode banenge, jabki chain ko lagbhag 60000 edges chahiye.

### Brute force

Saare 2 ki power n chunaav try karo. 40 lohar hi bahut zyada hain.

### Optimal

Recipe ke times par binary search karo. Ek limit par har lambi recipe apne ulte ko imply karti hai. Har auzaar ki recipes par ek helper ke saath chalo jiska matlab hai pehle wali koi chuni gayi; helper pichhle helper se aur recipe se nikalta hai, aur agli recipe ko rokta hai. Har rule do chunaav jodta hai, to ye 2-SAT hai: ye tabhi fail hota hai jab ek variable aur uska ulta ek hi strongly connected component me ho.

## Code likho

Input padho, `shortestDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-recipes-one-rare-tool-run]]

Time complexity O((n + S) · log n), S is the total list length hai aur extra space O(n + S) hai.

Aam galti: greedy chunaav, ya auzaar ki list me sirf padosiyon ko rokna.

**Bahuton me se zyada se zyada ek ek chain se hota hai, saare jodon se nahi.**
