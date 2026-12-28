## Samasya

**Jo jale pixels aapas mein jude hain unhe group karo, groups gino, aur dekho sabse bada kahan chamakta hai.**

```text
Input       Output
2           2 3 1.050000 3.600000
3 5 5       0 0 -1.000000 -1.000000
0 9 0 0 7
6 0 0 0 5
0 0 0 8 0
1 3 3
2 2 2
```

7 aur 8 aapas mein nahi chhoote, par dono 5 ko chhoote hain, isliye teeno ek diya hain.

## Samasya samjho

- Jala hua matlab level par ya usse upar.
- Chhoone ke liye corner kaafi hai.
- Centre ka pixel hona zaroori nahi, uska diye par hona bhi zaroori nahi.

> **Note:** Level bahut kuch tay karta hai. Bahut kam ho to shor diyon ko chipka deta hai; bahut zyada ho to halka diya tukdon mein toot jaata hai.

## Hal tak pahuncho

### Example 1: do rows ki photo

Rows `4 0 0 2` aur `0 8 0 4`, level 2. Padhna (0, 0) se shuru hota hai aur corner se (1, 1) ko le leta hai: size 2. Phir (0, 3) apne saath (1, 3) ko leta hai: size 2. Tie hai, isliye pehla jeetta hai. Uski row 8 / 12 = 0.667 aur column 8 / 12 = 0.667 hai, bright 8 ke paas.

**Kyun ye example?** Aath pixels mein corner, tie aur jhuka hua centre, teeno hain.

### Brute force

Padosiyon ko sabse chhota number copy karne do jab tak kuch na hile. Lambe ghoomte diye mein ek number ko hazaaron rounds lagte hain.

### Optimal

Photo par ek baar chalo. Jo jala pixel kisi ne nahi dekha, usse ek list shuru karo. List par aage badho; har pixel apne naye jale padosi ant mein jodta hai aur turant mark karta hai. Har pixel ek hi list mein ek hi baar aata hai. Sabse lambi list rakho aur uska weighted mean nikaalo.

## Code likho

Input padho, `count_lamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows * cols) hai aur extra space O(rows * cols) hai.

Aam galti: Index -1 ko aakhri column dekhne dena. Andhere pixels ka frame ise namumkin bana deta hai.

**Pixel ko daalte samay mark karo, dekhte samay nahi, phir koi do baar nahi gina jaata.**
