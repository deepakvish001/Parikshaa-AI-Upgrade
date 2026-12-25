## Samasya

**Batao kitni shaamon par koi list chhodta hai aur kitne workers bachte hain.**

```text
Input   Output
7 7 2   3 4
1 2
2 3
3 4
4 1
4 5
5 6
6 7
```

Worker 7 pehli shaam jaata hai, jisse 6 ke paas ek dost bachta hai. Agli shaam 6 jaata hai, phir 5. 1, 2, 3 aur 4 ka ghera kabhi nahi tootta.

## Samasya samjho

- Dosti dono taraf se hoti hai.
- `k` se neeche wale sab ek hi shaam jaate hain.
- Jo chala gaya wo list wale dost me nahi gina jaata.

> **Note:** Ginti sirf ghatti hai, to jo `k` se neeche gaya wo pakka jaayega.

## Hal tak pahuncho

### Example 1: doston ki ek line

Line 1-2-3-4 lo aur k = 2. Sire wale 1 aur 4 ka ek dost hai, wo pehli shaam jaate hain. Phir 2 aur 3 ke paas sirf ek doosra hai, to dono doosri shaam jaate hain. Jawab 2 shaamein aur 0 workers.

**Kyun ye example?** Isse dikhta hai ki kai workers ek saath jaate hain aur unka jaana doosron ko bhi bahar kar sakta hai.

### Brute force

Har shaam har worker ke dost dobara gino. Agar har shaam ek do hi jaayein to karib 25000 shaamein hain aur har ek me 150000 steps.

### Optimal

Har worker ke doston ki ginti rakho. Pehle group me wo sab hain jinki ginti `k` se kam hai. Group ke har worker ke har dost ki ginti ek ghatao. Jis dost ki ginti theek `k - 1` ho jaaye wo abhi limit se neeche gira hai, use agle group me daalo. Ye har worker ke saath ek hi baar hota hai, to koi do baar nahi judta. Har non-empty group ke liye ek shaam gino. Jo kabhi nahi jude wo bachte hain.

## Code likho

Input padho, `nightShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-night-shift-friends-wh-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: ginti aur girne par dost ko dobara jodna, ya agli shaam ke jaane walon ko abhi wali me mila dena.

**Graph ko rounds me chheelte waqt us pal par nazar rakho jab ginti limit paar karti hai.**
