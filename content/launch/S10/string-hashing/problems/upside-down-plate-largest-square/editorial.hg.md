## Samasya

**Sabse bada square block dhoondo jiski ghumi hui shakal bhi page me ho, aur aisa pehla block batao.**

```text
Input   Output
3 5     2 1 1
abzdc
cdyba
efghi
```

Sample 1 me row 1, column 1 wala block ghoom kar row 1, column 4 wala block ban jaata hai. Side 3 ke kisi block ki ghumi shakal page me nahi hai.

## Samasya samjho

- Ghume block ko original page ke blocks se milaaya jaata hai.
- Dono blocks overlap kar sakte hain ya ek hi ho sakte hain.
- Page zyada se zyada 300 by 300 hai.

> **Note:** Agar ek block chalta hai, to uske andar ka har chhota block bhi chalta hai: uski ghumi shakal partner ke andar hoti hai. Isliye chalne wali sides me koi gap nahi hota.

## Hal tak pahuncho

### Example 1: aisa block jo khud apni ghumi shakal hai

Rows `pq` aur `qp` wala 2 by 2 block lo. Ghumane par aakhri row ulti hokar upar aati hai, `pq`, aur phir `qp`. Ye wahi block hai, to ye khud apna partner hai aur hidden hai.

**Kyun ye example?** Partner ka page par doosri jagah hona zaroori nahi.

### Brute force

Har side ke liye har block ko text ki tarah likho. Kaam side ki chauthi ya usse badi power se badhta hai, jo 300 ke liye bahut slow hai.

### Optimal

Poore page ko ek baar 180 degree ghumao. Page ka ghuma hua block ab is ghume page ka aam block hai. Dono ke liye 2D prefix hash banao, aade ke liye ek base aur khade ke liye doosra, taaki har block ka hash kuch multiplications me mile. Side `k` ke liye ghume page ke hashes rakho, phir page ko padhne ke order me dekho. `k` par binary search karo. 61 bit prime modulus lo.

## Code likho

Input padho, `upsideSquare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:upside-down-plate-largest-squa-run]]

Time complexity O(r · c · log(min(r, c))) hai aur extra space O(r · c) hai.

Aam galti: rows aur columns ke liye ek hi base lena. Tab block aur uske diagonal mirror ka hash ek jaisa hota hai.

**Poore grid ko ek baar badal lo, to block by block badalne ki zaroorat nahi rehti.**
