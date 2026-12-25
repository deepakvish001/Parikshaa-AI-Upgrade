## Samasya

**Seconds ke wo pairs gino jinka gap unki strengths ke product ke barabar hai.**

```text
Input         Output
6             2
3 2 9 1 8 1
```

Second 4 ka strength 1 wala flash teen second pehle wale 3 aur do second pehle wale 2 ke saath pair banata hai.

## Samasya samjho

- Gap `j - i` zyada se zyada `n - 1` hai.
- To dono strengths ka product bhi zyada se zyada `n - 1` hai.
- `n` ya usse badi strength kisi pair ka bada sira nahi ban sakti.

> **Note:** Product chhota ho to dono me se chhota number uske square root se bada nahi hota.

## Hal tak pahuncho

### Example 1: badi strength baad me aati hai

Strengths 1, 7, 7, 7, 4 lo. Second 1 aur 5 ke beech 4 ka gap hai aur 1 guna 4, 4 hai. Badi strength 4 right sire par hai, to wahan se hum 4 seconds left dekhte hain aur 1 milta hai.

**Kyun ye example?** Isse dikhta hai ki bade sire se search dono taraf karni padti hai.

### Brute force

Saare pairs check karo. 100000 seconds me karib 5 billion pairs hain, bahut slow.

### Optimal

Har pair ko badi strength `x` wale sire se gino. Partner strength `v` zyada se zyada `x` hai, aur `x·v` zyada se zyada `n - 1`, to `v ≤ min(x, (n-1)/x)`, kabhi bhi karib 316 se zyada nahi. Har `v` ke liye partner sirf `x·v` seconds right ya left me ho sakta hai. Dono check karo. Barabar strengths wala pair dono siron se milega, isliye left me sirf `v < x` lo. Total kaam karib n guna 316 hai.

## Code likho

Input padho, `echoPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ping-gap-equals-strength-produ-run]]

Time complexity O(n √n) hai aur extra space O(n) hai.

Aam galti: har index se saari partner values try karna. Strengths 1 hon to ye quadratic ho jaata hai.

**Jab do factors ka product chhota ho, bade se chalo aur chhote ko try karo.**
