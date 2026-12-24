## Samasya

**Gate 1 se gate n tak zyada se zyada ek leaky canal wale routes gino.**

```text
Input   Output
4 5     2
1 2 1
2 4 1
1 3 0
3 4 1
1 4 0
```

Gate 4 tak teen routes hain. Gate 2 wale me do leaky canals hain, to wo mana hai, jawab 2.

## Samasya samjho

- `w = 1` leaky canal batata hai.
- Route ko leaky canals ki ginti se dekha jaata hai, lambai se nahi.
- Circle nahi hai, isliye routes ki ginti seemit hai.

> **Note:** Bina paani wale gates se bhi canals nikal sakte hain, unhe process karna zaroori hai taaki doosre ready hon.

## Hal tak pahuncho

### Example 1: sookhe gate se juda gate

Canals `1 2 1`, `3 2 0` aur `2 4 0` lo. Gate 3 ko paani nahi milta, phir bhi use gate 2 se pehle process karna padta hai. Gate 2 ko ek leak wala ek route milta hai, jo gate 4 tak jaata hai. Jawab 1.

**Kyun ye example?** Gate 3 tak pahuncha nahi ja sakta, par gate 2 uska intezaar karta hai. Sirf gate 1 se order shuru karo to beech me ruk jaoge.

### Brute force

Har route ek-ek karke chalo. Diamonds ki line har baar routes dugne karti hai, har limit se bahar.

### Optimal

Har gate ke liye `clean` aur `leaky` counts rakho, `clean[1] = 1`. Saare bina incoming canal wale gates se topological order banao. Theek canal dono counts agle gate me jodta hai. Leaky canal sirf clean count ko agle gate ke leaky me jodta hai. Saare jod 1000000007 se modulo lo aur gate `n` par dono jodo.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-routes-with-one-leak-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: gates ko number ke order me process karna.

**Ek chhota extra state, yahan leaks ki ginti, path counting ko har node ke kuch counts bana deta hai.**
