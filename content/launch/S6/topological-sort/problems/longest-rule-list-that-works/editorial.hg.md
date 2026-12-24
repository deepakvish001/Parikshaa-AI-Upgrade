## Samasya

**Bina takraav ke zyada se zyada shuruaati rules rakho, aur unka sabse chhota order print karo.**

```text
Input   Output
4 4     2
3 1     3 1 2 4
1 2
2 3
4 1
```

Rules 1 se 3 kehte hain ki spot 3, 1 se pehle, 1, 2 se pehle aur 2, 3 se pehle, yaani circle. To k 2 hai. Rule 4 bhi phenka jaata hai, chahe wo nuksaan na karta ho.

## Samasya samjho

- Sirf list ka shuruaati hissa rakha ja sakta hai, koi bhi subset nahi.
- Takraav ka matlab rakhe hue rules me circle.
- Order har step par sabse chhota hona chahiye.

> **Note:** Pehle kharab rule ke baad wale rules chale jaate hain, chahe har ek nuksaan na kare.

## Hal tak pahuncho

### Example 1: beech me tootna

3 spots lo, rules `2 1`, `1 3`, `3 2`. Pehle do rules se 2 1 3 banta hai. Teesra circle banata hai, to k 2 hai.

**Kyun ye example?** Isse dikhta hai ki teesra rule pehla hai jo ruk nahi sakta, aur order usse pehle ke do rules se aata hai.

### Brute force

k = 1, 2, 3 aur aage test karo, har ek par poora pass. 50000 rules par ye arabon steps hain.

### Optimal

Circle wali list me aur rules jodne par wo tooti hi rehti hai, isliye achhe k saare kharab k se neeche hain. Sabse bada achha k binary search se dhoondo, har ek ko Kahn se O(n + m) me test karo. Phir un k rules par min-heap wala Kahn chalao.

## Code likho

Input padho, `longestPrefix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-rule-list-that-works-run]]

Time complexity O((n + m) log m + n log n) hai aur extra space O(n + m) hai.

Aam galti: rakhe rules ki ginti ki jagah pehle kharab rule ka number print karna.

**Agar haan sirf ek baar naa me badalta hai, to kinare ke liye binary search karo.**
