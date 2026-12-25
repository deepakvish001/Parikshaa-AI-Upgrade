## Samasya

**Har period me ek regular ghanti kitni baar bajti hai, ye gino.**

```text
Input     Output
10 15 4   0
0 9       3
10 40     2
26 69     1
70 70
```

Ghanti 10, 25, 40, 55, 70 par bajti hai. 26 se 69 wale period me sirf 40 aur 55 hain, to jawab 2 hai.

## Samasya samjho

- `s` pehli ghanti hai aur `k` gap.
- `L` aur `R` dono period ka hissa hain.
- Period poora pehli ghanti se pehle bhi ho sakta hai.

> **Note:** Minutes itne bade hain ki unpar ek ek karke chal nahi sakte, isliye jawab division se aana chahiye.

## Hal tak pahuncho

### Example 1: minute 3 se 4 ke gap wali ghanti

s = 3 aur k = 4 ho to ghantiyan 3, 7, 11, 15, 19 par hain. Period 8 se 19 lo. 19 tak (19 - 3) // 4 + 1 = 5 ghantiyan. 7 tak (7 - 3) // 4 + 1 = 2. Jawab 3 hai, yaani 11, 15 aur 19.

**Kyun ye example?** Dayaan end khud ek ghanti hai aur baayan end ek ghanti ke theek baad hai, to dono ends test hote hain.

### Brute force

R tak ghanti baar baar bajao. Gap 1 aur R 10^12 ho to ek period ke liye 10^12 steps.

### Optimal

Minute `x` ya usse pehle ki ghantiyan `s + j * k ≤ x` hain, to `j` 0 se `floor((x - s) / k)` tak chalta hai. Isse `floor((x - s) / k) + 1` ghantiyan milti hain, aur `x < s` ho to 0. `[L, R]` ki ghantiyan wo hain jo `R` tak hain, `L - 1` tak wali hata ke.

## Code likho

Input padho, `countBells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-tuition-bell-window-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `(R - L) // k + 1` nikaalna. Ek hi lambai me ghantiyon ki ginti alag ho sakti hai, shuru kahan se hua is par.

**Daayein end tak gino, phir baayein end se pehle wala hata do.**
