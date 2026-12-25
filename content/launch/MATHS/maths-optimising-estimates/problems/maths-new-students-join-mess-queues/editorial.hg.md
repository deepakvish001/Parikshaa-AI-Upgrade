## Samasya

**`k` naye students ko limit wali lines me aise lagao ki unke turn numbers ka sum sabse chhota ho.**

```text
Input     Output
3 6       17
1 4 0
10 10 2
```

Khaali turn numbers counter 1 par 2 se 10, counter 2 par 5 se 10, aur counter 3 par 1 aur 2 hain. Sabse chhote chhe hain 1, 2, 2, 3, 4 aur 5, jinka sum 17 hai.

## Samasya samjho

- `a[i]` batata hai kitne pehle se khade hain, `c[i]` kitne aa sakte hain.
- Turn number me student aur uske aage wale sab gine jaate hain.
- `-1` ka matlab khaali jagah `k` se kam hai.

> **Note:** `k` 40 billion tak ho sakta hai, isliye students ko ek ek karke lagana possible nahi.

## Hal tak pahuncho

### Example 1: do lines, ek me jagah kam

0 aur 2 students wali lines lo, jagah 1 aur 9, aur 4 naye students. Level 3 ko pehli line ke liye 1 aur doosri ke liye 1 student chahiye, kul 2. Level 4 ko 3, level 5 ko 4. To level 5 theek fit hota hai: turn 1 aur phir 3, 4, 5, yaani 13.

**Kyun ye example?** Pehli line jaldi bhar jaati hai, to level aage sirf doosri line me badhta hai.

### Brute force

Har student ko heap se sabse chhoti jagah wali line me lagao. Sahi hai, par 40 billion students me bahut zyada time lagta hai.

### Optimal

Har line `a[i]+1` se `c[i]` tak ke turn numbers deti hai, aur student unme se ek leta hai. To best choice bas `k` sabse chhote numbers hain. Barabar baantna yahin se aata hai: jab tak kisi neeche wali line me jagah hai, koi line usse upar nahi jaati. Sabse bada level `T` binary search karo jisme `sum(min(c, max(a, T)) - a) <= k` ho. Har line ke liye `T` tak ke turns `top(top+1)/2 - a(a+1)/2` se jodo. Bache hue har student ko turn `T + 1` milta hai.

## Code likho

Input padho, `totalTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-new-students-join-mess-q-run]]

Time complexity O(n log C), C is the largest space hai aur extra space O(n) hai.

Aam galti: line ko uski jagah se upar bharna, ya sum 32 bits me rakhna.

**Jab har agla step pichhle se mehenga ho, to sabse saste steps lo, aur unki border dhoondho, chal kar wahan mat jao.**
