## Samasya

**Length 1 ke dhakke ke sabse kam aur sabse zyada work se frame ki shape ka naam batao.**

```text
Input   Output
3       bowl
2       valley
2 1     saddle
1 2
2
1 3
1 4
2
1 4
2 1
```

Case 2 mein baanti hui table 1, 2 aur 2, 4 hai. Uska work (pehla + 2 guna doosra) ka square hai, isliye kabhi negative nahi, aur dhakka (2, -1) par 0 hai.

## Samasya samjho

- `bowl` mein har dhakke ko work chahiye; `valley` mein ek dhakka muft hai.
- Diagonal sirf batata hai ki ek joint akela hile to kya hoga.
- Lamba dhakka work ko sirf ek positive number se scale karta hai, isliye length 1 kaafi hai.

> **Note:** Inke aam naam hain positive definite, positive semidefinite, negative definite, negative semidefinite aur indefinite.

## Hal tak pahuncho

### Example 1: do joints ki table

Rows 3, 0 aur 4, 0. Baant kar: 3, 2 aur 2, 0. Beech 1.5 aur wave 2.5, isliye low -1 aur high 4: saddle. Akela diagonal 3, 0 valley kehta.

**Kyun ye example?** Isse dikhta hai ki diagonal ke bahar ke numbers kyun nahi chhod sakte.

### Brute force

Joints ke har group ka determinant exact fractions mein nikalo. 200 joints ke liye groups bahut hi zyada hain.

### Optimal

Table ki jagah uska aur uske transpose ka mean lo; work wahi rehta hai. Aisi symmetric table ke liye high aur low sabse bada aur sabse chhota eigenvalue hain, aur `eigvalsh` inhe badhte kram mein deta hai. Dono ko tolerance se milao aur word chuno.

## Code likho

Input padho, `shape_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: `M` ko seedha `eigvalsh` mein dena. Wo table ka ek aadha padhta hai aur bina warning maan leta hai ki doosra aadha waisa hi hai.

**Pehle table ko barabar baanto, phir do signs shape ka naam bata dete hain.**
