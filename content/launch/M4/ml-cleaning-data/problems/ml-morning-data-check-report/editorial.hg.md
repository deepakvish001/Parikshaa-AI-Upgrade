## Samasya

**Har column ki chaar cheezein gino, use verdict do, aur wo rows gino jo pehle aa chuki hain.**

```text
Input       Output
1           0 4 1 1
5 3 1 30    2 2 0 2
200 0 1     0 1 0 3
260 50 3    1
230 12 1
228 nan 1
230 12 1
300 nan 1
231 4 1
```

Columns ko verdict 1, 2 aur 3 milte hain: ek bekaabu voltage, zyada gaps aur ek hi value; ek row dohrayi gayi hai.

## Samasya samjho

- Gap sirf `missing` mein ginte hain, aur kahin nahi.
- Verdict pehla sach niyam hai, isliye khaali column 4 hai, chahe 100 percent missing chalta ho.
- `repeated` baad wali rows ginta hai, pehli wali nahi.

> **Note:** Constant column sehatmand dikhta hai: koi gap nahi, kuch range ke bahar nahi. Phir bhi model usse kuch nahi seekhta, aur aksar matlab hota hai ki sensor atka hua hai.

## Hal tak pahuncho

### Example 1: ek chhoti file

Ek column, limits 0 se 10, `most` 20, values 3, gap, 12, 3. 4 mein se ek missing hai, 25 percent. Alag values 3 aur 12 hain. Ek value bahar hai. Verdict 2 hai, kyunki gap ka niyam limit ke niyam se upar hai. Rows: sirf aakhri dohrati hai, isliye `repeated` 1 hai.

**Kyun ye example?** Do niyam ek saath sach hain, aur kram faisla karta hai.

### Brute force

Har column ke set ke saath har value par chalo. 20 million values par Python loop ko kai second lagte hain.

### Optimal

`isnan` se gaps milte hain. Column sort karne par barabar values saath aati hain aur saare `nan` ant mein, isliye maujood padosiyon ke badlaav plus ek `distinct` hai. `nan` ke saath har tulna false hai, isliye `(table < low) | (table > high)` gaps ko khud chhod deta hai. Rows ke liye gaps mein namumkin number bharo, `lexsort` se sort karo aur barabar padosi gino. `np.select` pehla sach niyam leta hai.

## Code likho

Input padho, `check_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c · N log N) hai aur extra space O(c · N) hai.

Aam galti: "Bahar" ki jagah "andar nahi" likhna. Gap ke liye dono tulna false hain, isliye "andar nahi" sach ho jaata hai.

**Har check mein pehle tay karo ki gap ka matlab kya hai, warna NumPy tay kar dega.**
