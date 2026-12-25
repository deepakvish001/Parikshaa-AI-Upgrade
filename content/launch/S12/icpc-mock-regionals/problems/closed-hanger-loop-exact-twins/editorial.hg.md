## Samasya

**Frames ko band loop par aise lagao ki theek `k` padosi jodiyan same rang ki hon.**

```text
Input   Output
3 2     1 1 2 2 1 3
3 2 1
```

Counts 3, 2, 1 aur `k = 2` par loop `1 1 2 2 1 3` me twins sirf jagah 1-2 aur 3-4 par hain. Isme 4 blocks hain, yaani `6 - 2`.

## Samasya samjho

- Loop band hai, to aakhri aur pehli jagah bhi jodi hain.
- Twins aur rang badlav ka jod hamesha `N` hai.
- Koi bhi sahi loop chalega.

> **Note:** Loop me theek ek rang badlav kabhi nahi ho sakta, kyunki shuru wale rang par wapas aana padta hai.

## Hal tak pahuncho

### Example 1: ek bada rang

Counts 5, 2, 1 aur `k = 2` lo. Tab `D = 6` blocks, aur har rang ke zyada se zyada 3. Limits 3, 2, 1 hain, jod 6. To bade rang ke blocks 1, 1 aur 3 frames ke hain, aur baaki teen blocks unke beech baithte hain. Lambe block ke andar 2 twins bante hain.

**Kyun ye example?** Zyada blocks wala rang apne hi saath chipak jayega.

### Brute force

Frames ka har kram try karo. Ye sirf lagbhag das frames tak chalta hai.

### Optimal

Twins nahi, blocks gino. `D > 0` badlav wale loop me theek `D` blocks hote hain, to `b` blocks wale rang ko `1 ≤ b ≤ c` aur `b ≤ D // 2` chahiye, aur sab `b` ka jod `D`. Limits chhoti hon ya `D` rangon se kam ho to -1. Warna zyada blocks wale rang pehle positions 0, 2, 4 par, phir 1, 3, 5 par rakho. Aakhir me har rang ke ek block ko saare bache frames do.

## Code likho

Input padho, `hangFrames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-hanger-loop-exact-twins-run]]

Time complexity O(N + m log m) hai aur extra space O(N) hai.

Aam galti: limit `(D + 1) // 2` lagana, jo seedhi line ke liye sahi hai, loop ke liye nahi.

**Same padosi ki exact ginti ke liye pehle blocks me socho.**
