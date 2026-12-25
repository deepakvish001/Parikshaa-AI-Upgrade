## Samasya

**Ek hi step se badhne wali rows ki kursiyan jodo, kai halls ke liye.**

```text
Input    Output
4        52
10 2 4   15
5 0 3    15
1 1 5    7
7 3 1
```

Pehle hall me rows 10, 12, 14 aur 16 hain. Jodiyan 10 + 16 aur 12 + 14 dono 26 banati hain, to total 52 hai.

## Samasya samjho

- `a` pehli row ka size hai aur `d` do padosi rows ke beech ka step.
- `n` rows ki ginti hai. Aakhri row me `a + (n - 1) * d` kursiyan hain.
- Har hall ek alag sawaal hai.

> **Note:** Step `d` 0 bhi ho sakta hai. Tab saari rows barabar hain aur total `a * n` hai.

## Hal tak pahuncho

### Example 1: paanch rows jo 3 se badhti hain

a = 2, d = 3, n = 5 lo. Rows hain 2, 5, 8, 11, 14. Ulta likho to 14, 11, 8, 5, 2. Har column ka jod 16 hai. Paanch columns se 80 banta hai, jisme har kursi do baar gini gayi hai, to total 40 hai.

**Kyun ye example?** Rows ki ginti odd hai, isliye beech wali row ka koi alag saathi nahi. Do copies wali trick phir bhi chalti hai, kyunki beech wali row khud se hi milti hai.

### Brute force

Rows ek ek karke jodo. 10^4 halls aur har ek me 10^6 rows ho to 10^10 additions lagte hain, bahut slow.

### Optimal

Sum ko seedha aur ulta likho. Har column pehli row plus aakhri row hai, yaani `2a + (n - 1)d`. Aise `n` columns hain aur unme hall do baar aata hai. To total `n * (2a + (n - 1)d) / 2` hai. Product hamesha even hota hai, isliye division poora hota hai.

## Code likho

Input padho, `totalChairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-assembly-hall-chairs-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: 32-bit numbers use karna. Sabse bada total lagbhag 5 * 10^17 hai, isliye `long long` ya `long` chahiye, aur JavaScript me `BigInt`.

**Barabar step wale numbers ka total: terms ki ginti guna pehle aur aakhri ka average.**
