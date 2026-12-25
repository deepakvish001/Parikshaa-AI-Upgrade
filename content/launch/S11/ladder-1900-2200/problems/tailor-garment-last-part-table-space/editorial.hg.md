## Samasya

**Aakhri hissa aur kaam ka kram chuno taaki table sabse chhoti lage.**

```text
Input   Output
4       11 3
5 2
8 3
4 4
6 1
1 2
2 3
2 4
```

Part 4 khula 6 leta hai par fold hokar lagbhag kuch nahi, to wo pehle. Part 3 aakhri ho to sabse bhara pal part 2 silne ka hai.

## Samasya samjho

- Ek child ka poora subtree khatam hota hai tabhi agla child shuru.
- Hissa silne ke baad sirf uska folded size rehta hai.
- Aakhri hissa farak daalta hai: ek hi tree ko zyada ya kam table lag sakti hai.

> **Note:** Bade peak par chhote fold wala child pehle jaana chahiye.

## Hal tak pahuncho

### Example 1: do children

A (peak 9, fold 8) aur B (peak 8, fold 1). A pehle: max(9, 8 + 8) = 16. B pehle: max(8, 1 + 9) = 10.

**Kyun ye example?** Bada peak wala pehle nahi lagta.

### Brute force

Har aakhri hisse ke liye har part par children ka har kram try karo. Thode children me hi ginti phat jaati hai.

### Optimal

Do padosiyon ki adla badli dikhati hai ki children `peak - g` ke bade pehle lagte hain. Tab `peak(v) = max(pehle wale children ke g + peak_i, saare g + w[v])`. Tree ko ek baar root karke upar ki taraf peaks nikaalo. Neeche jaate waqt har part ko saare padosi pata hain; unhe sort karo, `held + peak` ke prefix aur suffix maxima rakho, aur ek padosi ko constant time me hatao (baad wale terms uske fold se ghat-te hain), to us child ki taraf wali side milti hai.

## Code likho

Input padho, `bestLastPart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-garment-last-part-table-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har root ke liye tree dobara ginna, ya bhoolna ki child hatane se baad wale terms bhi ghat-te hain.

**Har root poochha jaaye to har edge ki dono directions ek baar nikaalo.**
