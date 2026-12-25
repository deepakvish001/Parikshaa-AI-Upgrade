## Samasya

**Do releases ke liye un naharon ki sabse chhoti chaudai print karo jo dono use karte hain, jabki chaudai badalti rehti hai.**

```text
Input       Output
6 5         5
1 1 2 2 3   4
8 5 6 9 4   -1
2 4 3 5 6   4
1 2 4
2 4 3 5 6
2 4 5 6 3
2 4 6 2 1
```

Pehle releases nahar 2 aur 3 share karte hain, chaudai 8 aur 5. Nahar 2 ke 4 hone ke baad jawab 4 hai. Teesri query me koi common nahar nahi.

## Samasya samjho

- Nahar ka naam uska neeche wala junction `i` hai, aur chaudai `width[i]` hai.
- Release apne do junctions ke beech ke ikloute raaste ki har nahar use karta hai.
- Ek junction par milna nahar share karna nahi hai, tab jawab `-1` hai.

> **Note:** Release ki disha se farak nahi padta: `a` se `b` ke raaste me wahi naharein hain jo `b` se `a` me.

## Hal tak pahuncho

### Example 1: headworks se guzarte do raaste

1 ke neeche junction 2 aur 3 lo, aur 2 ke neeche junction 4. Ek release 4 se 3 jaata hai, doosra 2 se 3. Candidates hain lca(4,2) = 2, lca(4,3) = 1, lca(3,2) = 1 aur lca(3,3) = 3. 2, 1 aur 3 teeno dono raaston par hain. Sabse door wali jodi 2 aur 3 hai, to common raasta 2, 1, 3 hai.

**Kyun ye example?** Common hissa apne sabse upar wale junction par mudta hai, isliye uske dono sire ek doosre ke upar-neeche nahi hain.

### Brute force

Dono raaston ki naharein likho aur dono list ka intersection lo. Ek raaste me 30000 naharein ho sakti hain aur 20000 queries hain, karib 600 million steps.

### Optimal

Tree me do raaston ka common hissa ek juda hua tukda hota hai, yaani wo khud ek raasta hai. Uska har sira wo jagah hai jahan ek raasta doosre se alag hota hai, aur wo junction pehle raaste ke ek sire aur doosre raaste ke ek sire ka lowest common ancestor hota hai. To aise chaar nikaalo. Junction raaste a se b par tabhi hai jab dist(a,x) + dist(x,b) = dist(a,b). Dono raaston wale rakho, sabse gehra lo, phir usse sabse door wala. Us raaste ko heavy chain ke tukdon me kaato aur segment tree se minimum lo, sabse upar wale junction ki apni nahar chhod kar. Update sirf ek leaf badalta hai.

## Code likho

Input padho, `sharedNarrowest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:narrowest-canal-two-releases-s-run]]

Time complexity O(n + q log² n) hai aur extra space O(n) hai.

Aam galti: common raaste ke sabse upar wale junction ke upar ki nahar bhi le lena. Wo junction ki hai, raaste ki nahi.

**Pehle do paths ko ek path banao, phir aam chain query lagao.**
