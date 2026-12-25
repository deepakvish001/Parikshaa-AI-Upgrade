## Samasya

**Zyada se zyada kitne duels me home player kam se kam d se aage ho, ye batao.**

```text
Input      Output
4 3 2      3
7 3 12 6
9 2 4
```

Jodiyon (6, 4), (7, 2) aur (12, 9) me lead 2 ya zyada hai, aur visitors sirf teen hain, to 3 hi best hai.

## Samasya samjho

- Dono clubs ka har player zyada se zyada ek baar khelta hai.
- Theek `d` ki lead bhi jeet hai.
- Sirf jeeton ki ginti matter karti hai, kaun kisse lada ye nahi.

> **Note:** Jo home player sabse kamzor free visitor ko nahi hara sakta, wo kisi ko nahi hara sakta, to use chhod do.

## Hal tak pahuncho

### Example 1: do ke saamne teen

Home players 5 aur 9, visitors 8, 3 aur 4, aur d = 2. Sorted visitors 3, 4, 8 hain. Player 5, 3 ko harata hai. Player 9, 4 ko harata hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki chhota home player chhote visitor ko le, taaki agla visitor bade player ke liye bache.

### Brute force

Jeeton ki har possible sankhya ke liye sabse strong home players ko sabse kamzor visitors se check karo. Worst case me n guna m checks hote hain.

### Optimal

Dono lists sort karo. Home players par kamzor se chalo. Sabse kamzor bache visitor par pointer rakho. Agar player usse kam se kam `d` aage hai, to jeet gino aur pointer badhao. Warna ye player kisi ko nahi hara sakta, aage badho.

## Code likho

Input padho, `mostWins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kabaddi-duels-win-by-margin-run]]

Time complexity O(n log n + m log m) hai aur extra space O(n + m) hai.

Aam galti: sabse strong player ko sabse kamzor visitor ke saamne bhejna. Jo taakat mushkil duel me chahiye thi wo barbaad ho jaati hai.

**Sabse chhota resource lagao jo kaam kar de.**
