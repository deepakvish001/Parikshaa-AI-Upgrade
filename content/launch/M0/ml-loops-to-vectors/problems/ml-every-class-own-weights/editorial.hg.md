## Samasya

**Har bachche ke paper marks ko uski apni class ke plan se ek final score mein badlo.**

```text
Input      Output
1          50.0000 12.5000
2 2 3 2    9.0000 24.0000
10 20 30
5 0 10
1 2 3
4 5 6
1 0
0.5 1
0 2
0 1
0 1
1 0
0.5 0.5
1 2
```

Class 0 dono skills ko aadha ginti hai: bachche 0 ko 20 ka aadha plus 80 ka aadha milta hai, yaani 50. Class 1 ka plan alag hai, isliye wahi steps doosre numbers lete hain.

## Samasya samjho

- Teeno arrays ka pehla axis class hai.
- Papers step 1 mein gayab hote hain, skills step 2 mein.
- Jo bachta hai wo har class aur bachche ka ek number hai.

> **Note:** Neural networks ye hamesha karte hain: tables ka batch, har table apni alag table se multiply.

## Hal tak pahuncho

### Example 1: do classes, har ek mein ek bachcha

Dono bachchon ke marks 10 aur 20 hain. Class A ke weights 1 aur 0 hain, class B ke 0 aur 1, ek ek skill. Skill scores 10 aur 20 hain. Values 1 aur 3 ke saath final scores 10 aur 60 hain.

**Kyun ye example?** Marks barabar hain, isliye jo bhi farq hai wo sahi class ka plan lene se aata hai.

### Brute force

Class, bachcha, skill aur paper par loop. Sabse bade size par ye 2 · 2000 · 2000 · 20 = 160 million chhote steps hain, Python mein bahut dheema.

### Optimal

Letters likho: marks `bnd`, weights `bdk`, value `bk`. Pehle `bnd,bdk->bnk` papers par jodta hai. Phir `bnk,bk->bn` skills par jodta hai. Letter `b` dono baar rakha jaata hai, isliye koi class doosri mein nahi jhaankti.

## Code likho

Input padho, `final_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b * n * d * k) hai aur extra space O(b * n * k) hai.

Aam galti: Marks ke liye `bdn` likhna. Jab bachche aur papers barabar hon to koi error nahi aata, aur scores galat hote hain. Aise sizes se test karo jo sab alag hon.

**Har axis ko naam do, aur batch ka letter ant tak rakho.**
