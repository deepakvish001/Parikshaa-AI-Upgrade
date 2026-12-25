## Samasya

**Kya koi vertical line lamp positions ke set ko khud par reflect karti hai?**

```text
Input   Output
5       YES
1 2
7 2
3 5
5 5
4 0
```

Ends `x = 1` aur `x = 7` hain, to line `x = 4` hai. Har lamp ka partner same `y` par `8 - x` par maujood hai.

## Samasya samjho

- Reflection sirf `x` badalta hai; height `y` wahi rehti hai.
- Line do columns ke beech bhi ho sakti hai, jaise `x = 2.5`.
- Repeat hue marks ek hi baar gine jaate hain, kyunki sawaal set ke baare me hai.

> **Note:** Line ko nikaalne ki zarurat hi nahi. `min x + max x` ka jod kaafi hai, aur wo poora number rehta hai.

## Hal tak pahuncho

### Example 1: do columns ke beech wali line

`(2, 1)`, `(5, 1)`, `(3, 4)` aur `(4, 4)` lo. Ends ka jod 7 hai, to `x` ka mirror `7 - x` hai. Ye same height par 2 ko 5 par aur 3 ko 4 par bhejta hai. Jawab YES hai.

**Kyun ye example?** Line 3.5 par hai. Jo code ise poore number me round karta hai wo yahan fail hoga.

### Brute force

Pehle lamp ko same height wale har lamp se jodkar line guess karo, phir har mirror ke liye list scan karo. Worst case me ye cubic hai, 40000 lamps par namumkin.

### Optimal

Sabse left lamp ko sabse right lamp par hi girna hai, kyunki reflection `x` ka order ulta kar deta hai. Isliye sirf ek line chal sakti hai. Saari positions hash set me daalo. Har `(x, y)` ke liye `(min + max - x, y)` dhoondo. Pehli baar na mile to ruk jao. Ek pass ends ke liye aur ek pass check ke liye.

## Code likho

Input padho, `isMirrored` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-film-set-lamps-mirror-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Saare `x` ka average line maan lena. Repeat hue marks average ko ek taraf kheench dete hain.

**Mirror me dono kinaare aapas me jodi banate hain, isliye line wahi tay karte hain.**
