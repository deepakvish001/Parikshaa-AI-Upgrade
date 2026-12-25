## Samasya

**Wo pehle moves gino jinse pehle player ki jeet pakki ho.**

```text
Input     Output
7 1       1
2
#......
```

Chhe ke tukde ko do-do ke do tukdon me sirf beech ka block kaatta hai.

## Samasya samjho

- Block sirf un gamlon se banta hai jinme abhi phool hai.
- Block gamle `n - 1` ke aage gamle `0` tak ja sakta hai.
- Move pehla gamla aur lambai se banta hai.

> **Note:** Khaali gamla apne dono taraf ke phoolon ko hamesha ke liye alag karta hai.

## Hal tak pahuncho

### Example 1: do tukde

Sirf lambai 1 allow karo aur 2 phool ka ek tukda aur 1 phool ka ek tukda lo. Tab L ke tukde ki value L mod 2 hai, to values 0 aur 1 hain, aur XOR 1 hai. Akela phool todne par total 0: ek move. 2 wale tukde ka koi bhi phool todne par 1 aur 1 ke tukde bachte hain, total 0: do moves. To 3 jeetne wale moves hain.

**Kyun ye example?** Isse dikhta hai ki value 0 wale tukde ke moves bhi jeet sakte hain.

### Brute force

Khaali gamlon ke saare sets search karo, jo exponential hai aur karib 20 gamlon ke aage nahi chalta.

### Optimal

L lambai ka tukda apna alag game hai. Offset i par s lambai ka block i aur L - s - i ke tukde chhodta hai, to uski value g(i) XOR g(L - s - i) hai, aur g(L) wo sabse chhoti value hai jo nahi milti. Ye table karib n² guna t ka kaam hai. Kai tukde XOR se judte hain, aur move tab jeetta hai jab dono nayi values baaki tukdon ke XOR ke barabar hon. Agar koi gamla khaali nahi, to abhi koi tukda nahi: har pehla move circle ko n - s ki line bana deta hai, to g(n - s) = 0 wale har s ke liye n moves gino.

## Code likho

Input padho, `countWinningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-flower-bed-pluck-blocks-run]]

Time complexity O(n² · t) hai aur extra space O(n) hai.

Aam galti: circle ko gamle 0 se shuru hone wali line maan lena.

**Circle pehle cut ke baad line ban jaata hai.**
