## Samasya

**Zyada se zyada boards stack karo, har neeche wala strictly chauda aur kam se kam utna uncha.**

```text
Input   Output
5       3
6 7
2 3
4 3
4 5
9 6
```

(2,3) ke neeche (4,5) aa sakta hai, aur uske neeche (6,7). Chautha board fit nahi hota.

## Samasya samjho

- Boards kisi bhi kram me chun sakte ho.
- Boards ghuma nahi sakte.
- Chaudai strictly badhni chahiye, unchai barabar reh sakti hai.

> **Note:** Chaudai se sort karne par stack ka kram tay ho jaata hai, sirf heights chunni bachti hain.

## Hal tak pahuncho

### Example 1: ek chaudai ke do boards

(1,2), (3,4), (3,6), (5,6) lo. Chaudai 1 ki length 1. Chaudai 3 ke dono boards usse naape jaate hain, dono ko 2. Board (5,6), (3,4) ya (3,6) ke baad aakar 3 ka stack banata hai.

**Kyun ye example?** Chaudai 3 wale dono boards height se chain bana sakte the, par unki chaudai barabar hai.

### Brute force

Sort ke baad boards ka har set try karo. Har board par ye dugna hota hai.

### Optimal

Chaudai se sort karo. Ab aisi heights chahiye jo neeche na jaayein aur alag chaudai se hon. Har stack size ki sabse chhoti aakhri height rakho. Ek chaudai ke liye pehle har board ki jagah dhoondo, aur uske baad hi likho. Binary search ise fast banata hai.

## Code likho

Input padho, `tallestStack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sheets-stacked-wider-and-no-sh-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar chaudai ko tall se short sort karne wala aam trick. Barabar height allowed ho to do ek jaise boards phir bhi chain bana lete hain.

**Jab ek group ke items ek doosre ko use na kar sakein, to update baad me karo.**
