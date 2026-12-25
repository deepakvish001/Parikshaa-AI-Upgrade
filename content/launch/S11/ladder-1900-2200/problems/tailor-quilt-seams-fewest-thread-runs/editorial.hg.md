## Samasya

**S lambai ke kam se kam dhaagon se saari seams silo.**

```text
Input   Output
6 10    3
1 4
2 3
2 5
2 8
1 6
```

Point 2 par tukde 3, 5 aur 8 hain. Sirf 3 aur 5 saath aate hain, to 8 upar jaata, par upar wali 4 cm seam ke saath bahut lamba hai, isliye band hota hai.

## Samasya samjho

- Dhaaga path hai, to ek point se wo zyada se zyada do seams leta hai.
- Point par aaya har tukda wahin juda jaata hai, upar jaata hai, ya akela band hota hai.
- Ek point ho to 0 dhaage.

> **Note:** Parent tak sirf ek tukda ja sakta hai.

## Hal tak pahuncho

### Example 1: chaar tukdon wala point

S = 10 ke saath tukde 2, 3, 7, 8 lo. (2, 8) aur (3, 7) dono fit hain, to yahan do dhaage khatam, upar kuch nahi. S = 9 me sirf (2, 7) fit hai, aur 3 ya 8 me se ek upar ja sakta hai.

**Kyun ye example?** Isse dikhta hai ki tukda upar bhejne ke liye kabhi joda nahi khona.

### Brute force

Har point par seams ke jode ka har tareeka try karo aur paths naapo. Tareeke bahut tezi se badhte hain.

### Optimal

Leaves se root tak chalo. Point par tukde sort karo aur two pointers se sabse zyada jode gino. Har joda ek dhaaga bachata hai, to koi joda mat khoo. Jin tukdon ko hatane par jode utne hi rahein unme sabse chhota upar bhejo. Agar kisi tukde ko hatane se ginti bachti hai to usse lambe ko hatane se bhi, isliye binary search. Parent seam jodo; S paar ho to tukda band karo aur naya shuru.

## Code likho

Input padho, `minThreads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-quilt-seams-fewest-thre-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: jode check kiye bina sabse chhota tukda upar bhej dena.

**Pehle subtree me best ginti lo, phir parent ko sabse achha bacha tukda do.**
