## Samasya

**Ek chhoti range se n wazan aise chuno ki dhaage ke saare tukde alag wazan ke hon.**

```text
Input   Output
4 12    17 19 16 13
```

Nishaan 0, 17, 36, 52, 65 par hain. Unke dason differences alag hain, isliye dason tukde pehchaane ja sakte hain.

## Samasya samjho

- Tukda do nishaan hai: pehle bead se pehle ki jagah aur aakhri bead ke baad ki jagah.
- Range me karib `2n` values hain, jabki tukde karib `n * n / 2` hain.

> **Note:** Do tukdon me kuch beads common ho sakte hain. Phir bhi unka wazan alag chahiye.

## Hal tak pahuncho

### Example 1: p = 5 ke saath teen beads

Step 9 lo. Squares modulo 5 hain 0, 1, 4, 4. Nishaan 0, 10, 22, 31 hain, aur beads 10, 12, 9. Tukdon ke wazan 10, 12, 9, 22, 21, 31 hain.

**Kyun ye example?** Nishaan har baar karib 9 badhte hain, aur chhote shifts barabar lambai ke tukdon ko alag rakhte hain.

### Brute force

Sabse halka bead lo jo baithe, aur atakne par wapas jao. Kuch sau beads par range me koi wazan khaali nahi bachta, aur wapas jaana bahut badh jaata hai.

### Optimal

`p` ko `n` ke upar ka pehla prime lo, aur `mark(k) = s * k + (k * k mod p)`, jahan `s = b + p - 1` kam se kam `2p` hai. Shifts ka antar `p` se kam hai, isliye do nishaanon ka difference `d = j - i` bata deta hai. Same `d` ke liye square ka badlaav `2 * i * d + d * d` modulo `p` hai. `p` odd prime hai aur `d < p`, to isse `i` pata chalta hai. Isliye koi do tukde barabar nahi. Bead `s` plus `-(p - 1)` se `p - 1` tak ka badlaav hai, to wo `b` aur `b + 2p - 2` ke beech hai. 1500 tak har `n` ke liye ye zyada se zyada `b + 2n + 70` hai.

## Code likho

Input padho, `stringBeads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-string-every-piece-weighs-run]]

Time complexity O(n + sqrt(n) · gap between primes) hai aur extra space O(n) hai.

Aam galti: `n + 1` ko bina prime check kiye lena. 8 ya 9 par do tukde barabar ho sakte hain.

**Contiguous sums ho to pehle prefix sums banao aur array unse padho.**
