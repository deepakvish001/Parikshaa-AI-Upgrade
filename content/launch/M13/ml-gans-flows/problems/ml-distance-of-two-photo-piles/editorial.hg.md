## Samasya

**Numbers ki rows ke do dheron ko unke means ki doori aur unke failav ke farq se compare karo.**

```text
Input   Output
1       16.000000 2.000000 18.000000
2 2 1
0
2
3
7
```

Means 4 door hain, jisse 16 milta hai. Spreads 2 aur 8, beech wale term 4 ke saath 2 dete hain, isliye sum 18 hai.

## Samasya samjho

- Dono covariances `ddof = 1` use karti hain.
- Dono covariances barabar hon to spread wala hissa 0 hota hai.
- Covariance ke eigenvalues zero ho sakte hain; iski ijaazat hai.

> **Note:** Spread wala hissa directions ko bhi dekhta hai. Same variances lekin alag jhukaav wale do dher ek jaise nahi hain.

## Hal tak pahuncho

### Example 1: do jhuki hui lakdiyan

Maan lo dher 1 ka variance x direction mein 9 hai aur dher 2 ka y direction mein 4, aur kuch nahi. Covariances ka product 0 hai, isliye spread wala hissa 9 + 4 = 13 hai. Agar dher 2 bhi x par leta ho, to root 6 hai aur spread wala hissa 13 - 12 = 1 hai.

**Kyun ye example?** Wahi do sizes 13 ya 1 dete hain, yaani farq sirf direction ne banaya.

### Brute force

Root ka trace centred photos ke products ki table ke singular values ka sum bhi hai. Us table mein ek dher ki har photo ke liye row aur doosre ki har photo ke liye column hai, isliye hazaaron photos par wo bahut badi hai.

### Optimal

d by d matrices ke saath kaam karo. Pehli covariance ke eigenvectors lo aur uska symmetric root Q banao. Matrix Q C2 Q symmetric hai aur uske eigenvalues C1 C2 wale hi hain. Chhoti negative values ko 0 tak uthao, unke square roots jodo, aur wo sum formula mein rakho.

Neeche ka code wahi roots unhe pehle square kiye bina nikaalta hai. QR har dher ki centred rows ko, ginti minus 1 ke root se divide karke, ek chhoti table R mein badalta hai jisme R^T R = C hai. R1 R2^T ke singular values theek C1 C2 ke eigenvalues ke roots hain, isliye 0 wali eigenvalue aakhri digits tak 0 rehti hai. Dono tareeke chalenge.

## Code likho

Input padho, `pile_distance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) d^2 + d^3) hai aur extra space O((n + m) d) hai.

Aam galti: Do alag roots ko multiply karna. Uska trace tabhi sahi hai jab dono covariances ki directions same hon.

**Product symmetric nahi hai, lekin uske eigenvalues ke roots ek symmetric matrix se ya singular values se mil jaate hain.**
