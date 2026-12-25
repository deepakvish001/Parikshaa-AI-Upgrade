## Samasya

**Wo sabse chhota tick batao jab dono suiyan chahiye wale nishaan par hon.**

```text
Input              Output
1                  38
10 3 0 4 7 2 1 0
```

Pehli sui tab sahi hai jab `3k` ka 10 se remainder 4 ho, yaani `k = 8, 18, 28, 38`. Doosri tab jab `k = 3, 10, 17, 24, 31, 38`.

## Samasya samjho

- `a` aur `b` jump ke size hain; ye 0 bhi ho sakte hain.
- `u` aur `v` chahiye wale nishaan hain.
- Tick 0 bhi ginta hai.

> **Note:** Jawab 10^18 ke paas tak ja sakta hai.

## Hal tak pahuncho

### Example 1: common factor wala step

12 nishaan wale dial par mark 1 se 8 ke jump lo aur mark 9 maango. Chahiye `8k = 8`, 12 ke modulo me. Gcd 4 hai aur 8 ko divide karta hai, to divide karo: `2k = 2`, 3 ke modulo me, yaani `k = 1`. Sui ticks 1, 4, 7 par sahi hai. Mark 2 maangne par `8k = 1` banta hai, jiska koi jawab nahi.

**Kyun ye example?** Isse ek dial ke dono natije dikhte hain: chhota period, ya koi tick hi nahi.

### Brute force

Dono suiyan tick by tick chalao. 10^9 nishaan wale dials par ye 10^18 ticks le sakta hai.

### Optimal

Ek dial ke liye `a·k ≡ u - s (mod m)` solve karo. `g = gcd(a, m)` lo. Agar `g` right side ko divide nahi karta to jawab -1. Nahi to `k ≡ r (mod m/g)`, jahan `r` modular inverse se milta hai. Doosre dial ke liye bhi yahi karo. Phir `k = r1 + m1·x` likhkar doosri shart me daalo. `h = gcd(m1, m2)` lo: `h` ko `r2 - r1` divide karna chahiye, aur tab ek inverse se sabse chhota `x` milta hai.

## Code likho

Input padho, `firstTick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-dials-reach-marks-together-run]]

Time complexity O(log) per case hai aur extra space O(1) hai.

Aam galti: dono periods ko coprime maan lena.

**Pehle har shart ko saaf congruence banao, phir jodo.**
