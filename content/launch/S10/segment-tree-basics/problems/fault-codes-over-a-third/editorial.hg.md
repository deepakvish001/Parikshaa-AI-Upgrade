## Samasya

**Codes ke badalte rehne par, stretch ke ek-tihai se zyada meters par dikhne wale har code ki list do.**

```text
Input         Output
6 5           3 7
7 7 3 9 3 7   3 7
2 1 5         7
1 4 7         7
2 3 6
2 4 4
2 1 6
```

Meters 1 se 5 me codes 7, 7, 3, 9, 3 hain. 5 ka ek-tihai 2 se kam hai, to 7 aur 3 dono pass hain, aur 9 nahi.

## Samasya samjho

- Ek-tihai se zyada strict test hai: `3 · times > length`.
- Zyada se zyada do codes pass ho sakte hain, to line me do se zyada numbers nahi.
- Ek change sirf ek meter ko badalta hai.

> **Note:** Code ko dono halves ke sabse common code se nahi dhoondh sakte, kyunki wo dono me doosre ya teesre number par ho sakta hai.

## Hal tak pahuncho

### Example 1: teen-teen me cancel karna

Codes 5, 8, 5, 2, 5, 9 lo. Teen alag codes ek saath hatao, jaise 5, 8, 2. Bache 5, 5, 9. Aur koi triple nahi, to candidates 5 aur 9 hain. Ginne par 5, 6 me teen baar hai, aur 9 sirf ek baar.

**Kyun ye example?** Candidate jhootha bhi ho sakta hai, jaise yahan 9, isliye baad me ginna zaroori hai.

### Brute force

Har sawaal ke liye stretch ke saare codes map me gino. Ye 30000 guna 30000 steps tak jaata hai.

### Optimal

Teen alag codes hatane se length 3 ghatti hai aur koi bhi code zyada se zyada 1, to ek-tihai se upar wala code upar hi rehta hai. Har node me do codes aur counters rakho. Jodne ke liye doosre node ke pairs ek-ek karke daalo, aur teesra code aane par teeno counters ghatao. Query ke blocks jodo. Candidate ginne ke liye jitne bhi (code, position) pairs kabhi aate hain unhe sort karo, aur jo abhi sahi hain un par 1 wala tree rakho. Ginti `(code, l)` se `(code, r)` ke beech ka sum hai.

## Code likho

Input padho, `commonCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fault-codes-over-a-third-run]]

Time complexity O((n + q) · log² n) hai aur extra space O(n + q) hai.

Aam galti: summary ke counters ko asli ginti samajhna. Wo sirf cancel ke baad bacha hissa hain.

**Thode candidates jo merge ho jaayein, aur ek theek check, sab kuch ginne se behtar hai.**
