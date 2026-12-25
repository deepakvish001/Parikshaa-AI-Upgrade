## Samasya

**Saari cells ka median nikaalo jab har row sorted hai par columns nahi.**

```text
Input     Output
3 3       11
2 11 30
5 11 14
1 20 38
```

Saare nau points kram me 1 2 5 11 11 14 20 30 38 hain, to paanchva, yaani beech wala, 11 hai.

## Samasya samjho

- Sirf rows sorted hain; ek row ka doosri se koi rishta nahi.
- `r × c` odd hai, to beech ki jagah ek hi hai.
- Repeat values alag-alag gini jaati hain.

> **Note:** Median wo sabse chhoti value v hai jiske liye kam se kam aadhi cells (upar round karke) v se badi nahi hain.

## Hal tak pahuncho

### Example 1: teen chhoti rows

Rows 1 3 8, 2 4 6 aur 5 7 9 lo, to aadha upar round karke 5 hai. 5 aazmao: rows ki ginti 2, 2 aur 1, total 5, to 5 kaafi hai. 4 aazmao: ginti 2, 2 aur 0, total 4, kaafi nahi. To median 5 hai.

**Kyun ye example?** Value 5 teesri row me hai, baaki rows ke beech se door.

### Brute force

Saari values ek list me copy karo, sort karo aur beech wali lo. Chalta hai, par O(rc log rc) time aur rc extra space lagta hai, aur sorted rows ka fayda nahi leta.

### Optimal

Positions nahi, values par search karo. Sabse chhota jawab sabse chhota pehla element hai, sabse bada sabse bada aakhri element. Trial value ke liye har row me binary search karke us se badi na hone wali values gino aur jodo. Total aadhe se kam ho to low badhao, warna high ghatao. Loop us value par rukta hai jahan ginti pehli baar aadhe tak pahunchti hai, aur wo value grid me zaroor hoti hai.

## Code likho

Input padho, `middleScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-middle-score-of-row-so-run]]

Time complexity O(r log c log V), V is the range of the points hai aur extra space O(1) extra hai.

Aam galti: row medians ka median lena, ya lower bound lagana, jo trial ke barabar values chhod deta hai.

**Jab rows sorted hon to ginti sasti hai, isliye jawab ko value se search karo.**
