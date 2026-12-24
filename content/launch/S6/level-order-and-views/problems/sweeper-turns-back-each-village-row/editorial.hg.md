## Samasya

**Kono ko row-dar-row likho, jisme row 1, 3, 5 aur aage right se left ho.**

```text
Input             Output
7                 1 3 2 4 5
1 2 3 4 -1 -1 5
```

Chowk 1 hai. Row 1 me 2 3, likhi 3 2. Row 2 me 4 5, waisi hi.

## Samasya samjho

- `-1` yaani us side gali nahi.
- Chowk row 0 hai aur sabse pehle likha jaata hai.
- Saare kone ek hi line me print hote hain.

> **Note:** Palatne se sirf likhne ka kram badalta hai. Agli row phir bhi left se right banti hai.

## Hal tak pahuncho

### Example 1: teen rows, upar se bhari hui

`8 1 2 3 4 5 6` lo. Row 0 me 8. Row 1 me 1 2, likhi 2 1. Row 2 me 3 4 5 6, waisi hi. Jawab 8 2 1 3 4 5 6.

**Kyun ye example?** Aakhri row chaudi hai, to galat disha turant dikh jaati hai.

### Brute force

Pehle saari rows jama karo, phir odd wali ulat kar jod do. Yahan kharcha barabar hai, bas data par ek extra pass.

### Optimal

Abhi wali row left se right kram me rakho aur ek flag jo bataye ki row ulti hai ya nahi. Flag on ho to row ko aakhir se likho, warna shuru se. Phir agli row left se right banao aur flag palto.

## Code likho

Input padho, `sweepOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweeper-turns-back-each-villag-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ulti row par children bhi ulte daalna. Tab agli row bigad jaati hai.

**Data ek hi kram me rakho, sirf padhne ka tareeka badlo.**
