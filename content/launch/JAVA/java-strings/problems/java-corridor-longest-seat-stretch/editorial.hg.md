## Samasya

**Bench par ek jaise letters ka sabse lamba aur sabse baayan group kaunsa hai?**

```text
Input     Output
2         BBB
RRBBB-G   none
------
```

`BBB` teen seats ki hai aur `RR` tatha `G` se badi hai; sirf `-` wali bench par koi stretch hai hi nahi.

## Samasya samjho

- `-` kabhi answer ka hissa nahi banta, chahe kitne bhi saath hon.
- Answer letters khud hain, unki ginti nahi.

> **Note:** nayi stretch best ko tabhi hatati hai jab wo usse sach mein lambi ho.

## Hal tak pahuncho

### Example 1: ek tie aur ek gap

`pp-qq` lo. `pp` se best length `2` aur start `0` set hota hai. `-` start aage le jaata hai aur ginta nahi. Phir `qq` bhi `2` tak pahunchta hai, jo `2` se zyada nahi, isliye best wahi rehta hai. `substring(0, 2)` `pp` deta hai.

**Kyun ye example?** isse tie ka rule aur khaali seat se stretch ka tootna dono dikhte hain.

### Brute force

Har start aur end ke liye beech ki saari seats check karo aur ek letter wala sabse lamba hissa rakho. Do sau seats ki bench par ye baar baar wahi checking hai, par answers milane ke liye kaafi tez hai.

### Optimal

Index `i` se ek baar chalo aur `start` rakho, yani abhi wali stretch ki pehli seat. Jab `charAt(i)` aur `charAt(start)` alag hon, to `i` se nayi stretch shuru hoti hai. Seat letter ho aur `i - start + 1` best length se zyada ho to start aur length yaad rakho. Ant mein `substring(bestStart, bestStart + bestLength)` answer hai; best length zero ho to `none`. `substring` ka doosra number aakhri character ke baad wala index hai, length nahi.

## Code likho

Input padho, `longestStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `substring(bestStart, bestLength)` likhna, ya stretch ko tabhi check karna jab agla letter aaye.

**`charAt` se padho, `substring` se kaato, aur end index aakhri se ek aage rakho.**
