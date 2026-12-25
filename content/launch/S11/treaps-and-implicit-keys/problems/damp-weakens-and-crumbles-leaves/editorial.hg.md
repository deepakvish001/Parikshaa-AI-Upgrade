## Samasya

**Blocks se ghatao, marne wale patte hatao, blocks khiskao, patte jodo aur sum batao.**

```text
Input       Output
5 9         1
5 2 8 3 6   14
1 1 5 2     1
4 1 4       12
2 3 4 0     10
1 1 2 1     0
4 1 9       2
3 1 7
4 2 3
1 6 9 5
1 1 5 3
```

Pehli seelan me ek patta theek 0 par pahunchta hai, jo bikhra hua hi gina jaata hai.

## Samasya samjho

- Jagah hamesha abhi wali, chhoti ya lambi, line ki hai.
- End se aage ke numbers maujood hisse tak kat jaate hain.
- Patta sirf damage se bikharta hai.

> **Note:** Sum 6 · 10^10 tak ja sakta hai, to 64-bit lo.

## Hal tak pahuncho

### Example 1: kaun marta hai

4 1 6 2 lo aur 2 ki seelan jagah 2 se 4 par daalo. Strengths 4, -1, 4, 0 ho jaati hain. Doosra aur chautha patta bikharta hai, 4 4 bachta hai, total 8.

**Kyun ye example?** Isme ek patta 0 se neeche aur ek theek 0 par hai, beech me ek bacha hua.

### Brute force

Har event par list dobara banao. 60000 patte aur 30000 events me ye karib 10^9 steps hain.

### Optimal

Line ko implicit treap me rakho. Har node apne subtree ka pending nuksaan, sabse chhoti strength aur sum rakhta hai. Damage do split aur ek mark hai. Phir mark wale tukde me khojo: subtree ki sabse chhoti strength positive ho to chhod do. Warna mark push karo, dono children dekho, aur node khud mara ho to children ka merge lautao. Har patta zyada se zyada ek baar hatta hai, to saare deletions milakar O((n + q) log n).

## Code likho

Input padho, `dampDamage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:damp-weakens-and-crumbles-leav-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: zinda node par ruk jaana, jabki uske neeche mara patta ho sakta hai.

**Har element ek hi baar hat sakta ho to removals ek-ek karo, aur unhe subtree minimum se dhoondo.**
