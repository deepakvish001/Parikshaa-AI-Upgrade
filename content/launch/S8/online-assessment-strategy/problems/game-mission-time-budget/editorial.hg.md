## Samasya

**Har mission ka zyada se zyada ek tareeka chuno taaki T minutes me points sabse zyada hon.**

```text
Input      Output
4 10       18
2 3 5 9
3 4 6 10
4 5 7 14
1 1 2 2
```

Mission 3 ka full clear 7 minutes leta hai aur 14 deta hai. Bache 3 minutes me mission 2 ka quick clear (4 points) aata hai. Total 18.

## Samasya samjho

- Ek mission ke dono rewards me se sirf ek milta hai.
- Bacha time bekaar jaata hai, isliye use bharna zaroori hai.
- Points `int` ki range paar kar sakte hain.

> **Note:** Ye test ke partial score jaisa hai: abhi quick hissa ya baad me poora.

## Hal tak pahuncho

### Example 1: teen missions aur das minutes

Missions `(6,66,7,67)`, `(5,50,9,51)` aur `(5,50,8,51)`, `(a,p,b,q)` ke roop me, T = 10. Best rate pehle ka quick clear hai, 11 points per minute. Wo 4 minutes khaali chhodta hai aur sirf 66 points deta hai. Baaki do ke quick clear saare 10 minutes lete hain aur 100 dete hain.

**Kyun ye example?** Isse dikhta hai ki rate wala niyam bas andaaza hai, aur table ko budgets compare karne hote hain.

### Brute force

Har mission ke liye skip, quick aur full try karo. 200 missions me 3 ki power 200 choices hain. Sirf chhote tests pass hote hain.

### Optimal

`best[t]` = `t` minutes me sabse zyada points. Ek ek mission jodo. `t` bade se chhote jaane par `best[t - cost]` abhi bhi pehle ke missions ka hai, to wahi mission do baar nahi lagta. Dono options usi step me check hote hain.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:game-mission-time-budget-run]]

Time complexity O(n · T) hai aur extra space O(T) hai.

Aam galti: usi array par pehle quick loop aur phir full loop chalana, jisse dono lag jaate hain.

**Har item ke kuch options me se ek chunna groups wala knapsack hai.**
