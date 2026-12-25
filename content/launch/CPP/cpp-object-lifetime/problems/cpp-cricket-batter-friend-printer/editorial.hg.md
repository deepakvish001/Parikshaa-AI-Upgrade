## Samasya

**Bahar ke functions private numbers wale objects ko print aur compare kaise karein?**

```text
Input        Output
2 3          ravi 7(4) sr=175
asha 30 20   ravi 7(4) sr=175
ravi 7 4
f 1 2
b 1 6
f 1 2
```

ravi 7 runs 4 balls par hai, rate 175, aur asha 30 runs 20 balls par, rate 150, isliye ravi tez hai. Six ke baad asha 36 runs 21 balls par hai. 36 * 4 = 144 aur 7 * 21 = 147, to ravi ab bhi tez hai.

## Samasya samjho

- Print hone wala strike rate neeche round hota hai, par comparison nahi.
- Jis batter ne ball nahi kheli uska rate `0` hai.

> **Note:** `faster` apne do arguments mein se ek ka reference deta hai, isliye koi batter copy nahi hota.

## Hal tak pahuncho

### Example 1: do rates jo ek hi number par round hote hain

a ke 3 balls par 1 run lo aur b ke 1000 balls par 333. Dono `sr=33` print karte hain. Cross multiply karo: `1 * 1000 = 1000` aur `333 * 3 = 999`, to a tez hai.

**Kyun ye example?** print wali values compare karte to ye tie lagta.

### Brute force

Aise library type se fractions compare karo jo kabhi round nahi karta. Simple aur sahi hai, aur class wala version har side ek multiplication se wahi kaam karta hai.

### Optimal

Dono functions ko class ke andar `friend` declare karo, to wo `runs` aur `balls` padh sakte hain. `operator<<` stream aur batter leta hai aur stream wapas deta hai. `faster` `long long` mein `b.runs * a.balls` ko `a.runs * b.balls` se compare karta hai, zero balls ki jagah 1 lekar.

## Code likho

Ek `Batter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: rounded rates compare karna, ya `operator<<` se kuch return na karna.

**Friend ko private data ki chaabi milti hai, bina member bane.**
