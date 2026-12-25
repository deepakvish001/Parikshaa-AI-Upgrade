## Samasya

**c elements ke n atoms wale bina kram ke rooted trees gino, har atom par zyada se zyada k barabar branches.**

```text
Input   Output
5 1 2   7
```

5 atoms wali 9 shapes me se do me ek jagah teen ya zyada barabar akele atoms hain, to 7 bachti hain.

## Samasya samjho

- Limit har atom par lagti hai, sirf head par nahi.
- `k`, `n` se bada ho sakta hai; tab kuch mana nahi hota.
- `c` modulus se bahut bada ho sakta hai.

> **Note:** Barabar matlab same elements aur same shape, neeche tak.

## Hal tak pahuncho

### Example 1: n = 3, c = 1, k = 1

Ek atom wala 1 molecule hai aur do atoms wala 1. Teen atoms ke head ke neeche 2 atoms chahiye: do atoms wali ek branch chalti hai, do barabar akele atoms nahi. Jawab 1 hai.

**Kyun ye example?** Mana ki gayi barabar jodi dikhati hai ki limit kya karti hai.

### Brute force

Size ke hisaab se saare molecules likho aur branches ke liye unke saare sets. Inki ginti exponentially badhti hai.

### Optimal

t_d, d atoms wale molecules ki ginti hai, aur f_i, i atoms wale branch sets ki. Size d ki har tarah factor (1 - x^((k+1)d)) / (1 - x^d) deti hai. Logarithm product ko i · f_i = s_j · f_(i-j) ke sum me badal deta hai, jahan t_d, d ke multiples par s me d · t_d jodta hai aur (k+1)d ke multiples par (k+1) · d · t_d ghatata hai. Ye bharna kul n log n hai. t_(i+1) = c · f_i se loop band hota hai. To s aur f saath-saath bante hain, aur online convolution ko dono products bhejne hain: naya f purane s ke saath, aur naya s purane f ke saath.

## Code likho

Input padho, `countMolecules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:branch-molecule-copy-limit-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: jaane hue factor wala online convolution yahan lagana. Tab aadhe products chhoot jaate hain.

**Jab series khud ko define kare, to use left se right solve karo aur products ko halves me aage bhejo.**
