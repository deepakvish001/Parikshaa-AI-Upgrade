## Samasya

**Batao sabse lambi family line sabse chhoti se kitni badi hai.**

```text
Input                Output
9                    1
1 2 3 4 5 -1 6 7 8
```

Lines 7 aur 8 par peedhi 4 me, 5 aur 6 par peedhi 3 me khatam hoti hain. To jawab 4 minus 3 hai.

## Samasya samjho

- Har number ek insaan hai, aur `-1` yaani wo child nahi hai.
- Line sirf wahan khatam hoti hai jahan koi bachcha nahi.
- Lambai logon me gini jaati hai, upar 1 se.

> **Note:** Ek bachche wala insaan line ka ant nahi hai.

## Hal tak pahuncho

### Example 1: do asamaan sides

`2 7 1 -1 -1 8` lo. Sabse bade 2 ke bachche 7 aur 1 hain. 7 ka koi nahi, to ek line ki lambai 2 hai. 1 ka ek bachcha 8 hai, to doosri line 2, 1, 8 ki lambai 3 hai. Jawab 1.

**Kyun ye example?** 1 ka sirf ek bachcha hai, to koi line 1 par nahi rukti.

### Brute force

Har insaan ka peedhi number likho, parent se ek zyada, phir bina bachchon walon ke numbers me se sabse bade me se sabse chhota ghatao. Ye O(n) hai par tree arrays me chahiye.

### Optimal

Tree par ek baar chalo aur peedhi number parent se child ko do. Bina bachchon wala insaan ek line khatam karta hai, to wo number ab tak ke sabse chhote aur sabse bade se milao. Na hone wale child me mat jao. Walk ke baad bade me se chhota print karo.

## Code likho

Input padho, `lineGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-lines-longest-and-short-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: na hone wale child ko line ka ant maan lena. Tab ek bachcha hote hi sabse chhoti line galat chhoti ho jaati hai.

**Line leaf par khatam hoti hai, na hone wale child par nahi.**
