## Samasya

**Har keel ke liye line par sabse paas ki jagah aur us tak ki doori nikaalo.**

```text
Input        Output
2            4.000000 1.000000 4.000000
2 2          0.000000 1.000000 0.500000
1.00 1.00    3.600000 4.800000 8.000000
2.00 0.00
4.00 5.00
0.00 0.50
1 2
0.00 0.00
3.00 4.00
10.00 0.00
```

Case 2 mein keel (10, 0) aur arrow (3, 4) hain: dot products 30 aur 25 hain, isliye t 1.2 hai, foot (3.6, 4.8) hai aur doori 8.

## Samasya samjho

- Line ka koi ant nahi, isliye t 0 se neeche ya 1 se upar ho sakta hai.
- Arrow sirf disha dikhata hai; uski lambai se foot nahi badalna chahiye.
- Zero wala arrow ek hi point chhodta hai.

> **Note:** Foot ko aksar projection kehte hain. Data par line fit karna aage isi right angle se hota hai, bas arrows zyada hote hain.

## Hal tak pahuncho

### Example 1: ek keel, ek line

Start (1, 0), arrow (0, 2), keel (4, 6). Keel minus start (3, 6) hai. Dot products 12 aur 4 hain, isliye t = 3. Foot (1, 6) hai aur doori 3.

**Kyun ye example?** Arrow ki lambai 2 hai, isliye divide karna bhoolna, ya sirf 2 se divide karna, galat foot deta hai.

### Brute force

Squared doori t mein ek katori hai. Teen naapi hui heights uska sabse neecha point tay kar deti hain. Exact fractions se ye chalta hai, par dheere aur ek ek keel karke.

### Optimal

Jo bachta hai wo arrow se right angle par hona chahiye, isliye (nail - start - t way) · way = 0. Isse t = (nail - start) · way / (way · way) milta hai. Sab keelon ke liye ye ek matrix aur vector ka product hai, aur `t[:, None]` jawab ko wapas rows mein phailata hai.

## Code likho

Input padho, `nails_to_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Arrow ki lambai se divide karna, uske square se nahi. Arrow do baar aata hai: ek baar dot product mein, ek baar uske saath chalne mein.

**Pehle right angle, phir `way · way` se ek division.**
