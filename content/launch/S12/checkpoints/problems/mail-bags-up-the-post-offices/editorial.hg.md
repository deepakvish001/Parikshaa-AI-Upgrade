## Samasya

**Wo pehli chaalein gino jo doosre sorter ko haarne wali position me chhodti hain.**

```text
Input         Output
6 3           5
1 2 2 1 5
0 5 3 7 4 9
```

Pehle sample me office 2 aur 5 ke remainders ka XOR 1 hai, aur paanch chaalein use 0 karti hain.

## Samasya samjho

- `p[i]` office `i` ke upar wala office hai, aur office 1 aakhri hai.
- Ek chaal 1 se `k` bags ek step upar le jaati hai.
- Winning chaal ke baad doosre player ke paas jeetne ka koi raasta nahi hona chahiye.

> **Note:** Odd depth ke bags ek chaal me even depth par jaate hain, aur isi se wo alag hain.

## Hal tak pahuncho

### Example 1: offices ki ek chhoti line

Offices 1, 2, 3 line me lo, k = 2, aur bags 0, 4, 2. Office 2 depth 1 par hai, to sirf wahi ginta hai: 4 mod 3 barabar 1. Office 2 se 1 bag le jaakar 3 bacha sakte hain. Office 3 ko 2 bags bhej kar office 2 ko 3 ke multiple par le jana hoga, aur uske paas 2 hain. To dono chaalein jeetti hain.

**Kyun ye example?** Isme ek winning chaal aise office se aati hai jo khud ginti me nahi hai.

### Brute force

Game ki har position memory ke saath search karo. Kuch bags ke baad hi positions bahut zyada ho jaati hain.

### Optimal

Agar sorter even depth ke office se t bags le jata hai, to doosra wahi t bags odd office se aage le jata hai. Isliye ye bags matter nahi karte, aur game odd offices ka set hai, har ek 1 se k bags lene wala game jiski value a mod (k+1) hai. Sabka XOR lo. Result 0 ho to jawab 0. Warna har office par zyada se zyada ek achha move size hai: odd office apni value ghatata hai, aur even office apne parent ki value badhata hai. Check karo ki office ke paas utne bags hain.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mail-bags-up-the-post-offices-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: even offices ki chaalein bhool jana, ya k+1 ki jagah k se remainder lena.

**Staircase game me sirf har doosra step ginta hai, par winning chaal kisi bhi step se shuru ho sakti hai.**
