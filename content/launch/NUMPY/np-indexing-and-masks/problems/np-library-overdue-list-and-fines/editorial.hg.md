## Samasya

**Kaunsi books late hain, aur har book par kitna fine hai?**

```text
Input      Output
2          1 3
4 7 2      0 0 6 0
3 7 10 0   0
2 5 1      0 0
1 2
```

Book 3, 7 ki limit ke saamne 10 din bahar rahi, to uspar 3 din guna 2 rupaye. Book 2 theek 7 din bahar hai, jo limit se zyada nahi.

## Samasya samjho

- List mein book numbers hain, jo indexes se ek zyada hote hain.
- Fines array `days` jitna lamba hai, time wali books par zero.

> **Note:** "zyada" ka matlab comparison strict hai.

## Hal tak pahuncho

### Example 1: do late books

days 4, 9, 5, 8 lo, limit 5 aur rate 10. Mask False, True, False, True hai. `nonzero` indexes 1 aur 3 deta hai, to books 2 aur 4 hain. `where` True jagahon par (days - 5) * 10 aur baaki par 0 leta hai: 0, 40, 0, 30.

**Kyun ye example?** isme ek book theek limit par hai, jo list se bahar rehti hai.

### Brute force

Books par loop chala kar har late book ka number append kar sakte ho aur har fine nikaal sakte ho. Sahi hai, par comparison Python mein ek ek value par chalta hai.

### Optimal

`days > limit` likhne se har element ek saath compare hota hai aur boolean mask milta hai. `np.nonzero` har dimension ke liye ek array wala tuple deta hai, isliye 1-D mask ke liye element `[0]` lo aur 1 jodo. `np.where` ke do roop hain; teen arguments ke saath wo har element ke liye doosre aur teesre mein se chunta hai, jisse fines ek line mein ban jaate hain. Original array sirf padha jaata hai.

## Code likho

Input padho, `overdue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `nonzero` ke baad `[0]` ya `+ 1` bhool jaana, jisse list mein book numbers ki jagah indexes aate hain.

**Mask ek baar banao, phir usse positions poochho ya usse values chuno.**
