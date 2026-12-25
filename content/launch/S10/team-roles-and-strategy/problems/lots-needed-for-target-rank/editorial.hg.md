## Samasya

**Har target rank ke liye batao ki team ko kam se kam aur kitne lots band karne hain.**

```text
Input        Output
3 3 3        0 2 -1
1 10 20 40
8 5 30
2 60
2 30
4 200
4 2 1
```

Team teen rivals se neeche hai. Ek aur lot se 2 lots aur penalty 35 banti hai, jo sirf kam ya slow lots wale rivals ko paar karti hai. Do aur lots se 3 lots aur rank 2 aati hai.

## Samasya samjho

- Penalty me har lot ka band hone wala minute judta hai, uski length nahi.
- Rival ke saath poori barabari tumhare liye theek hai.
- Jo lot minute `e` ke baad khatam ho, wo nahi gina jaata.

> **Note:** Har target alag sawaal hai, isliye ek table banao aur use dobara use karo.

## Hal tak pahuncho

### Example 1: do chhote lots aur ek lamba lot

s = 0, p = 0, t = 0, e = 20 aur lots 9, 2, 3 lo. k = 0 par score (0, 0) hai. k = 1 par (1, 2), k = 2 par (2, 7), aur k = 3 par (3, 21), kyunki lots 2, 5 aur 14 par band hote hain. (2, 8) wala rival k = 0 aur k = 1 par tumse upar hai, aur k = 2 se neeche.

**Kyun ye example?** Isse dikhta hai ki k ke saath score kaise badalta hai aur rival kahan paar hota hai.

### Brute force

Har target ke liye lots ek ek jodo aur har baar saare rivals gino. 20000 targets, lots aur rivals par ye karib 8 · 10^12 steps hain.

### Optimal

Ek tay `k` ke liye `k` sabse chhote lots badhte order me sabse jaldi band hote hain, isliye penalty sabse chhoti hoti hai, aur agar koi choice limit me aati hai to ye bhi aati hai. Bada `k` hamesha upar rank deta hai kyunki pehle lots ki ginti dekhi jaati hai. To `k` ke saath rank kabhi kharab nahi hoti. Rivals ko lots, phir penalty se sort karo aur har rank binary search se nikaalo. Har target pehla achha `k` binary search se dhoondta hai.

## Code likho

Input padho, `lotsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lots-needed-for-target-rank-run]]

Time complexity O((n + m) log(n + m) + q log n) hai aur extra space O(n + m) hai.

Aam galti: penalty me lot ki length jodna. Penalty me wo clock minute judta hai jis par lot band hua.

**Jab score ek ginti aur time ka sum ho, to shortest first har ginti ke liye sabse achha deta hai.**
