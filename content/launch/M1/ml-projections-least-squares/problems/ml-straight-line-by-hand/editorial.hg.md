## Samasya

**Wo slope aur height nikaalo jinse misses ke squares ka sum sabse chhota ho.**

```text
Input   Output
2       2.500000 0.500000
3       0.000000 5.500000
0 1 2
1 2 6
2
5 5
3 8
```

Averages 1 aur 3 se naapne par points (-1, -2), (0, -1) aur (1, 3) hain. Products ka sum 5 hai aur x ke squares ka 2, isliye slope 2.5 hai aur line x = 0 par 0.5 se guzarti hai.

## Samasya samjho

- Miss seedha upar neeche naapa jaata hai, line se right angle par nahi.
- Dono equations kehti hain ki misses ka sum 0 hai, aur x guna miss ka sum bhi 0 hai. Inhe **normal equations** kehte hain.
- Jab saare x barabar hon to dono equations ek hi baat kehti hain, isliye line ek rule se chunni padti hai.

> **Note:** Doosri baat ka matlab hai ki misses ki list x ki list se right angle par hai. Har least squares fit mein yahi sach hai.

## Hal tak pahuncho

### Example 1: teen kurte

Points (2, 1), (4, 4), (6, 4). Averages 4 aur 3. Wahan se: (-2, -2), (0, 1), (2, 1). Products 4 + 0 + 2 = 6, squares 4 + 0 + 4 = 8, slope 0.75, height 3 - 0.75 · 4 = 0. Misses -0.5, 1 aur -0.5 hain: unka sum 0 hai.

**Kyun ye example?** Yahan misses ko haath se dono baaton par jaancha ja sakta hai.

### Brute force

Dono equations exact fractions se hal karo. Jawab sahi hai, par lambe numbers ke fractions dheeme hain.

### Optimal

Pehle height poochho: misses ka sum 0 hona chahiye, isliye line dono averages se guzarti hai. Origin wahan le jao to sirf slope bachta hai: products ka sum divided by x ke squares ka sum. Khiske hue numbers chhote hain, isliye kuch bada cancel nahi hota.

## Code likho

Input padho, `cloth_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: x ke squares jaise raw sums lena. x das lakh ke paas ho to kaam ka hissa un 12 digits ke peeche chhupta hai jo cancel ho jaate hain.

**Pehle averages par jao, phir do chhote sums divide karo.**
