## Samasya

**Line ke kram wali posts se sabse bada balanced arch banao aur top ki position batao.**

```text
Input           Output
7               5 3
2 4 9 7 5 3 1
```

Post 3 (height 9) se pehle 2 posts (2, 4) aur baad me 4 ghatti posts hain. Chhoti side tay karti hai: 2 aur 2, to 5 posts.

## Samasya samjho

- Heights top tak strictly badhti aur uske baad strictly ghatti hain.
- Dono sides me barabar posts hoti hain.
- Size aur top ki position print karni hai.

> **Note:** Size hamesha odd hota hai.

## Hal tak pahuncho

### Example 1: lambi chadhai, chhota utaar

1, 3, 4, 8, 2, 1 lo. Top 8 par left chain 1, 3, 4, 8 (size 4) aur right chain 8, 2, 1 (size 3) hai. Arch har side 2 posts rakhta hai: 5 posts. Left side ek post chhodti hai.

**Kyun ye example?** Dono sides jodne par 6 aata, jo balanced nahi hai.

### Brute force

Posts ka har set try karke dono halves check karo. Har post par ye dugna hota hai.

### Optimal

Har post par khatam hone wali sabse lambi badhti chain left se scan karke nikaalo. Ghatti side ke liye right se wahi karo. Top ke sizes `a` aur `b` hon to arch har side `k = min(a, b)` use kar sakta hai, top ko ginte hue, yaani `2k - 1` posts. Lambi chain posts chhod kar hamesha chhoti ho sakti hai.

## Code likho

Input padho, `bestArch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:balanced-arch-from-yard-posts-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono sides ko waise hi jodna, jisse arch unbalanced ho jaata hai.

**Jab do sides barabar honi hon, to chhoti side jawab tay karti hai.**
