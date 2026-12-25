## Samasya

**Line ko k blocks me kaato taaki blocks ke andar same-patrol pairs ki dooriyon ka jod sabse kam ho.**

```text
Input     Output
4 2       1
1 1 2 2
```

Pehle sample me do pairs saath-saath hain, ek cut sirf ek ko todta hai, to total 1 hai.

## Samasya samjho

- Group line me padosiyon ka run hai.
- Pair sirf ek group ke andar shor karta hai, aur shor uski doori hai.
- Theek `k` groups, koi khaali nahi. Zyada groups se nuksaan nahi hota.

> **Note:** Block ka shor per-scout cheezon ka jod nahi hai, to prefix sums kaam nahi aate.

## Hal tak pahuncho

### Example 1: ek patrol, do groups

Ek patrol ke paanch scouts lo. Size 2 aur 3 ke groups 1 aur 1 + 1 + 2 = 4 dete hain, total 5. Size 1 aur 4 se 10 banta. Barabar kaatna jeetta hai.

**Kyun ye example?** Block ka shor lambai se bahut tez badhta hai, to balance matter karta hai, par jagah patrols tay karte hain.

### Brute force

Har end aur group count ke liye har aakhri cut try karo. Ye karib 20 × 12000 × 6000 steps hain.

### Optimal

Pair apni doori har us block me jodta hai jisme dono sire hon. Aise non-negative pair weights ke sum quadrangle inequality maante hain, to end daayein jaane par best aakhri cut kabhi baayein nahi jaata. Beech wale end ko uske allowed cuts scan karke solve karo, phir chhoti ranges ke saath dono taraf recurse karo. Block do pointers se rakho, har patrol ki ginti aur positions ka sum ke saath; ek kadam shor ko constant time me update karta hai. Har layer me pointers O(n log n) chalte hain.

## Code likho

Input padho, `leastNoise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shouting-patrols-split-the-col-run]]

Time complexity O(k · n · log n) hai aur extra space O(n) hai.

Aam galti: cuts greedy se ek-ek karke chunna.

**Monotone best cut aur khisakne wala block cost milkar k n log n dete hain.**
