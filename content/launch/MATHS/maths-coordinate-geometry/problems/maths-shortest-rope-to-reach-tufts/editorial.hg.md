## Samasya

**Sabse chhoti poori rassi batao jo kam se kam k guchhon tak pahunche, aur pahunch wale guchhe gino.**

```text
Input   Output
5 3     5 3
0 0
3 4
0 2
5 1
6 0
1 0
```

Squared distances 25, 4, 26, 36 aur 1 hain. Teesri sabse chhoti 25 hai, jo 5 ka square hai. 26 wala guchha bas bahar hai.

## Samasya samjho

- Circle ke upar wala guchha gina jaata hai.
- `r` poora number hai, `px py` khoonta hai.
- `r` ko upar round karne se `k` se zyada guchhe pahunch me aa sakte hain.

> **Note:** Squared distances 8·10^18 tak ke integers hain, jo 64 bits me aate hain. JavaScript me BigInt lagao.

## Hal tak pahuncho

### Example 1: upar round karne se guchha judta hai

Khoonta (0,0), guchhe (2,3), (4,0) aur (0,4), aur k = 1. Squared distances 13, 16 aur 16 hain. Sabse chhoti 13 hai. Koi poora square iske barabar nahi: 3² = 9 kam hai, 4² = 16 chalega. To r = 4, aur teeno guchhe pahunch me hain. Jawab 4 3 hai.

**Kyun ye example?** Rounding se ginti 1 se 3 ho jaati hai, jo bhoolna aasaan hai.

### Brute force

Lambai guess karo, andar ke guchhe gino, aur guess par binary search karo. Ye sahi hai par saare guchhe karib 32 baar dekhta hai.

### Optimal

Guchha theek tab pahunch me hai jab uski squared distance `D`, `D ≤ r²` ho. Kam se kam `k` guchhe tab pahunch me hain jab k-vi sabse chhoti `D`, `r²` se zyada na ho, to `r` us value `d` ke liye sabse chhota integer hai jisme `r² ≥ d`. 10^18 ke paas ke number ka float square root ek se galat ho sakta hai, to use integer multiplication se theek karo. Phir har `D ≤ r²` gino.

## Code likho

Input padho, `shortestRope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shortest-rope-to-reach-t-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `sqrt` par bharosa karna: `d = 10^18 + 1` ke liye wo theek 10^9 deta hai.

**Squares compare karo, aur aakhri faisla integers ko karne do.**
