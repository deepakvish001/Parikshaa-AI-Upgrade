## Samasya

**`n` dino ke har allowed pass-fail log ke liye `f * f` jodo, jahan `f` fails ki ginti hai.**

```text
Input   Output
4 1     16
```

`n = 4` aur `k = 1` me do `F` saath nahi aa sakte. Chaar logs me ek `F` hai aur teen me do, to sum 4 + 3 · 4 = 16 hai.

## Samasya samjho

- Letters ka order niyam ke liye matter karta hai, pain ke liye nahi.
- `k` zyada se zyada 8 hai, to abhi ki streak ke 9 hi options hain.
- `n` `10^18` tak ho sakta hai, isliye din-ba-din chalna namumkin hai.

> **Note:** Sirf logs ki ginti jaanna kaafi nahi. Ginti se squares nahi bante.

## Hal tak pahuncho

### Example 1: do din, ek fail lagataar allowed

`n = 2`, `k = 1` lo. Shuru me streak 0 par (1, 0, 0) hai. Din 1 ke baad streak 0 par (1, 0, 0) aur streak 1 par (1, 1, 1). Din 2 ke baad streak 0 par (2, 1, 1) aur streak 1 par (1, 1, 1). Squares ka jod 2 hai, jo `PF` aur `FP` se match karta hai.

**Kyun ye example?** Isme teeno numbers saath chalte dikhte hain, aur mana wala log `FF` kabhi banta hi nahi.

### Brute force

Abhi ki streak aur ab tak ke fails par table rakho aur din-ba-din chalo. Chhote `n` ke liye sahi hai, par karib `n²` steps lagte hain.

### Optimal

Logs ke ek group ke liye ginti `c`, `f` ka sum `s1` aur `f²` ka sum `s2` rakho. Pass teeno numbers ko bina badle streak 0 par le jaata hai. Fail unhe agli streak par `c`, `s1 + c` aur `s2 + 2·s1 + c` banakar le jaata hai. Ye sab fixed factors wala jod hai, to ek din `3(k+1)` size ka matrix hai, zyada se zyada 27. Squaring se use power `n` tak uthao aur har streak ka `s2` jod do.

## Code likho

Input padho, `releasePain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:total-pain-of-all-build-logs-run]]

Time complexity O((3k + 3)³ log n) hai aur extra space O(k²) hai.

Aam galti: `n` ko `1000000007` se modulo karna. Matrix ki powers us period se repeat nahi hoti.

**Bahut strings par squares ka sum chahiye to saath me ginti aur seedha sum rakho, phir sab linear hai.**
