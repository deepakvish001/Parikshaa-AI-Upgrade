## Samasya

**d din tak rakhi gayi kitaab ka fine nikalo.**

```text
Input   Output
30 50   50
```

Kitaab 30 din bahar rahi. 7 free hain, to 23 din ka paisa lagta hai, yaani 69 rupaye. Keemat 50 hai, to fine 50 hai.

## Samasya samjho

- `d` wo din hain jitne kitaab bahar rahi.
- `p` kitaab ki keemat hai aur sabse bada fine bhi.
- 7 din tak fine 0 hai.

> **Note:** Do seemayein hain: paid din 0 se neeche nahi ho sakte, aur fine keemat se upar nahi ho sakta.

## Hal tak pahuncho

### Example 1: do hafte baad lauti kitaab

14 din aur 100 keemat lo. Pehle 7 din free hain, to 7 din ka paisa lagta hai. 7 gunaa 3 yaani 21 rupaye. 21, 100 se zyada nahi, to fine 21 hi rehta hai. Keemat 15 hoti to usi kitaab ka sirf 15 lagta.

**Kyun ye example?** Isme aam case dikhta hai, aur chhoti keemat ke saath seema bhi.

### Brute force

Din-din gino aur 7ve ke baad har din 3 jodo, keemat par ruk jao. Ye chalta hai, par ek hi jod baar-baar karta hai.

### Optimal

Late din `d - 7` hain, aur ye negative ho to 0. Fine late din gunaa 3 hai. Agar fine `p` se bada hai, to use `p` kar do. Kuch comparisons se jawab turant mil jaata hai.

## Code likho

Input padho, `libraryFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-book-late-fine-cap-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: 7 ya usse kam din wala case bhool jaana. Tab program negative fine print karta hai.

**Apne jawab ki sabse chhoti aur sabse badi value zaroor check karo.**
