## Samasya

**Wo torans gino jo do me se kam se kam ek disha me parchi se match karte hain.**

```text
Input   Output
4 2     7
a???
```

`a???` se 8 strings match karti hain. Unme sirf `aaba` aur `abaa` ek doosre ka reverse hain, to 7 torans hain.

## Samasya samjho

- Toran ek joda hai: string aur uska reverse.
- Palindrome apna hi reverse hai, to uske jode me ek string hai.
- Parchi ek disha se, dono se, ya kisi se bhi match nahi ho sakti.

> **Note:** Parchi ka symmetric hona zaroori nahi.

## Hal tak pahuncho

### Example 1: ek sire wali chhoti parchi

2 phool aur parchi `b?` lo. Isse ba aur bb match karti hain. Ulti parchi `?b` se ab aur bb. Union hai ab, ba, bb. Palindrome sirf bb. To (3 + 1) / 2 = 2 torans.

**Kyun ye example?** Teen strings me union aur palindrome ka sudhaar dono dikh jaate hain.

### Brute force

Har `?` ko har tareeke se bharo aur har toran ko set me daalo. Zyada question marks ho to ye `k` ki power unki ginti jitna hai.

### Optimal

Maano parchi se `M` strings match karti hain. Ulti parchi se bhi `M`. Maano `B` dono se: jagah `i` ko `s[i]` aur `s[n-1-i]` dono me fit hona hai, to jagahon par 0, 1 ya `k` guna karo. Union me `2M - B` strings hain aur wo reverse karne par bhi union me rehti hain. Uske palindromes dono se match karte hain, aur unhe yahi numbers pehle aadhe hisse par (beech wala milakar) gin lete hain: `P`. Non-palindrome toran me 2 strings aur palindrome me 1, to jawab `(2M - B + P) / 2`, 2 ka inverse lekar.

## Code likho

Input padho, `countTorans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:door-toran-hung-either-way-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `M + P` ka aadha karna, jo sirf symmetric parchi par sahi hai.

**Mirror ko ek maan kar ginna ho to pehle set ko mirror ke andar band karo.**
