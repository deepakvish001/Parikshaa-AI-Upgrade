## Samasya

**Exchange se bahar ki taraf booster wala niyam lagao aur boosters gino.**

```text
Input   Output
6 10    1
1 2 6
2 3 5
2 4 7
4 5 3
4 6 2
```

Joint 2, 6 m par hai, to use dono cables ke liye ek booster chahiye. Phir joint 4 booster se 7 m aage hai, aur uski sabse lambi cable 3 m, total theek 10.

## Samasya samjho

- Booster joint par lagta hai, cable par nahi.
- Ek booster us joint se door jaane wali saari cables ke liye hai.
- `reach` ke barabar doori par booster nahi chahiye.

> **Note:** Niyam tay hai, to kuch optimise nahi karna: bas sahi kram me use lagana hai.

## Hal tak pahuncho

### Example 1: do cables ke liye ek booster

reach 6, cable 1-2 4 m, aur cables 2-3 3 m aur 2-4 5 m lo. Joint 2 par lambi cable se 9 m banta hai, to ek booster lagta hai. Phir joints 3 aur 4 ko 3 m aur 5 m milta hai. Total ek booster.

**Kyun ye example?** Do bahar wali cables dono lambi hain, phir bhi ek hi booster khareedna hai.

### Brute force

Har joint ke liye exchange se raasta dobara chalo aur niyam lagao. 40000 joints ki line par ye karodon steps hain.

### Optimal

Joints ko breadth-first order me lo. Pehle har joint ki sabse lambi bahar wali cable note karo. Joint ki doori uske parent ki di hui value plus cable ki lambai hai. Agar wo plus sabse lambi cable `reach` se zyada ho to ek booster gino aur 0 par reset karo.

## Code likho

Input padho, `boosters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boosters-where-the-signal-woul-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har lambi cable ke liye alag booster ginna.

**Jo jaankari parent se child ko jaati hai, uske liye BFS order me ek pass kaafi hai.**
