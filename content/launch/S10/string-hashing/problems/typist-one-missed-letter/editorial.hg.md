## Samasya

**Har query ke liye wo positions gino jinka letter hatane se original tukda copy ban jaata hai.**

```text
Input       Output
9 3         2
newssnews   1
1 6 4       1
1 2 1
3 8 1
```

Query 1 me `newss` aur `news` ki common shuruaat 4 letters ki hai aur common ant 1 letter ka. To 4 + 1 - 4 + 1 = 2 positions kaam karti hain.

## Samasya samjho

- Original me `m + 1` letters hain, copy me `m`.
- Jo positions ek hi text deti hain wo bhi alag alag ginti hain.
- Saare tukde ek hi page se aate hain, isliye prefix hashes ki ek table har query ke kaam aati hai.

> **Note:** Position `i` hatao. `i` se pehle ke letters copy ki shuruaat ke barabar hone chahiye, aur `i` ke baad ke letters uske ant ke barabar.

## Hal tak pahuncho

### Example 1: beech me ek dohraya hua letter

Original `abbbc` aur copy `abbc` lo. Common shuruaat `abb` hai, to p = 3. Common ant `bbc` hai, to t = 3. m = 4 ke saath jawab 3 + 3 - 4 + 1 = 3 hai: teeno `b` letters.

**Kyun ye example?** Barabar letters ki ek line se kai sahi positions milti hain, aur wo ek lagataar range banati hain.

### Brute force

Har position hatakar milaao. Ek query me lagbhag m squared steps lagte hain, aur m 100000 tak ho sakta hai.

### Optimal

Position `i`, 0 se ginkar, tab kaam karti hai jab `i ≤ p` aur `i ≥ m - t` ho. To jawab us range ka size hai, `max(0, p + t - m + 1)`. Hash do blocks ko ek step me milaata hai. Agar length k ke blocks barabar hain to usse chhoti shuruaat bhi barabar hai, isliye binary search `p` nikaal deta hai, aur `t` bhi waise hi. Bada prime modulus aur random base lo.

## Code likho

Input padho, `missedLetter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-one-missed-letter-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: aisa hash jo bas 64 bits me overflow hota rahe. Thue-Morse text ise har base ke liye tod deta hai.

**Ek deletion comparison ko common shuruaat aur common ant me baant deta hai.**
