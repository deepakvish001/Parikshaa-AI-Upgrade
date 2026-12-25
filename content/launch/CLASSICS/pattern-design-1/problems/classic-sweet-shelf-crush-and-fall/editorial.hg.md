## Samasya

**Crush wale rounds tab tak chalao jab tak shelf badalna band na ho.**

```text
Input   Output
4 3     ...
BCD     .CD
BDC     .DC
AAA     .CD
BCD
```

Shuru me sirf row `AAA` line hai. Girne ke baad pehle column me teen `B` aa jaate hain, jisse doosra round banta hai.

## Samasya samjho

- Line ke liye ek seedh me 3 ya zyada ek jaisi mithaiyan chahiye.
- Ek round ki saari lines ek saath hatti hain.
- Khaali cells kabhi line ka hissa nahi hote.

> **Note:** Round ke andar kram zaroori hai: pehle sab mark karo, hatao baad me.

## Hal tak pahuncho

### Example 1: ek lamba single column

Ek column `C C D D D C` lo, upar se neeche. Round 1 me teen `D` hatte hain. Upar ke do `C` aakhri `C` par girte hain, aur round 2 me teeno hat jaate hain.

**Kyun ye example?** Doosri line shuru me hoti hi nahi. Wo girne se paida hoti hai.

### Brute force

Teen ka har group mark karo, phir mithaiyon ko ek-ek cell girao jab tak kuch na hile. Har girane wala pass poora shelf padhta hai, to lambe shelf par ek round me bahut passes lagte hain.

### Optimal

Har row aur har column me current line ka start rakho. Letter badle ya line khatam ho, to lambai 3 ya zyada hone par us hisse ko mark karo. Dono directions ke liye wahi bina badla board padho. Phir har column me neeche se upar chalo aur har bina mark wali mithai ko neeche ki agli khaali jagah par rakho; baaki me dots bharo. Jab koi round kuch mark na kare, ruk jao.

## Code likho

Input padho, `crush` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-sweet-shelf-crush-and-run]]

Time complexity O(k · R · C) for k rounds hai aur extra space O(R · C) hai.

Aam galti: columns dekhne se pehle row wali lines saaf kar dena, jisse share hone wali line toot jaati hai.

**Jab cheezein ek saath hoti hain, to pehle mark karo, badlo baad me.**
