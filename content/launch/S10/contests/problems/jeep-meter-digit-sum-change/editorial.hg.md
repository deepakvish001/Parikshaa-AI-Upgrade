## Samasya

**[L, R] ki wo readings x gino jinka digit sum D jodne par theek T badalta hai.**

```text
Input      Output
4          18
1 20 9 0   2
1 20 9 9   2
1 9 2 -7   0
1 20 9 1
```

D = 9 par jab x 0 par khatam nahi hota to ek carry hota hai, aur badlaav 9 - 9 = 0 hai.

## Samasya samjho

- `x` safari ke shuru ki reading hai, aur `x + D` ant ki.
- Numbers 10^18 tak hain, isliye jawab ko 64 bit chahiye.
- Jo badlaav koi `x` nahi de sakta uski ginti 0 hai.

> **Note:** Badlaav digits par nahi, sirf is par nirbhar hai ki kitne columns me carry hua.

## Hal tak pahuncho

### Example 1: 5 jodna

D = 5 aur T = -4 lo. D ka digit sum 5 hai, to 5 - 9k = -4 se k = 1 carry milta hai. 1 se 12 me wo x chahiye jinka aakhri digit 5 ya zyada ho: 5, 6, 7, 8, 9.

**Kyun ye example?** Ye do numbers ki shart ko carries ki ginti bana deta hai.

### Brute force

Har x try karo, D jodo aur digit sum compare karo. Range me 10^18 numbers ho sakte hain.

### Optimal

k = (digitsum(D) - T) / 9 lo; agar ye 0 se 19 tak ka poora number nahi hai to jawab 0 hai. Sabse chhote digit se chalte hue x ≤ N me theek k carries wale gino. State me carry, ab tak ki carries, aur ye hai ki x ke neeche wale digits N ke neeche wale digits se bade hain ya nahi. Jawab count(R) - count(L - 1) hai.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeep-meter-digit-sum-change-run]]

Time complexity O(19 · 19 · 10) per case hai aur extra space O(19) hai.

Aam galti: neeche se chalte hue N se compare aise karna jaise upar se chal rahe ho. Upar ka alag digit neeche ki har baat ko badal deta hai, aur barabar digit purana faisla rakhta hai.

**Digit sum kaise badlega, ye digits nahi, carries tay karte hain.**
