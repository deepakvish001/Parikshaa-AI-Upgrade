## Samasya

**Saare matches ke points jodo.**

```text
Input   Output
4       7
2 1
0 0
1 3
4 0
```

Scores hain 2 aur 1, 0 aur 0, 1 aur 3, aur 4 aur 0. Inse 3, 1, 0 aur 3 points milte hain, to total 7 hai.

## Samasya samjho

- `n` matches ki ginti hai.
- Har line me pehla number tumhari team ke goal hain.
- Haar se kuch nahi judta.

> **Note:** Sirf dono numbers ki tulna maayne rakhti hai, antar kitna bada hai ye nahi.

## Hal tak pahuncho

### Example 1: teen match wala hafta

Scores 5 aur 4, 1 aur 1, aur 0 aur 6 lo. Pehla jeet hai, to total 3. Doosra draw hai, to total 4. Teesra haar hai, to 4 hi rehta hai.

**Kyun ye example?** Teeno nateeje ek-ek baar aate hain, to saari branches chalti hain.

### Brute force

Store kiye scores par do alag passes me jeet aur draw gino, phir total nikalo. Ye sahi hai par har score rakhta hai.

### Optimal

Total 0 se shuru karo. Har match ke do numbers padho. Pehla bada ho to 3 jodo. Else if dono barabar hon to 1 jodo. Warna kuch mat karo. Loop ke baad total print karo.

## Code likho

Input padho, `teamPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:football-team-points-from-goal-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `>=` ke saath do alag `if` likhna, tab draw ko zyada points mil jaate hain.

**if aur else if ki chain me sirf ek branch chalti hai.**
