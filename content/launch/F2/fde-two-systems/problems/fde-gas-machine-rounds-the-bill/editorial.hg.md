## Samasya

**Bills aur card slips ke farak ko 2 hisson mein baanto: bekaar rounding, aur asli galtiyan.**

## Samasya samjho

Jis list mein lagbhag har row "different" ho, uski koi keemat nahi. Accountant ko chhoti list chahiye. Poore rupee wali machine bill ko zyada se zyada 50 paise hila sakti hai, upar ya neeche, isliye wahi hamari limit hai.

> **Note:** Tolerance ek business rule hai, coding trick nahi. Number customer se lo aur report mein likho.

## Hal tak pahuncho

Pehle units: bills whole paise mein hain, slips decimal point wale rupees mein. 102460 ke bill ke liye `1024.6` ki slip lo. **Kyun ye example?** `1024.6 * 100` 102460 se baal barabar kam number deta hai. `CAST` use kaat kar 102459 kar deta hai, aur exact payment 1 paise wali "rounding" row ban jaata hai.

**Pehle round, phir cast: `CAST(ROUND(paid_rs * 100) AS INTEGER)`.** Uske baad sab whole numbers hain, aur koi comparison chaunka nahi sakta.

## Code likho

`card_paise` ko CTE mein ek baar nikalo, phir use farak aur `CASE` dono mein lagao. Doosra tab amount ko 2 decimals ke saath text mein likhta hai aur point hata deta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein farak 0, -2, -45 aur 2700 hain. Phone sirf aakhri wale ke liye karna hai.

**Time complexity:** `M` bills ke liye `O(M log M)`: key par ek join, aur sort.

**Aam galtiyan:** sirf `CAST`, exactly 50 paise par khatam hone wale bill ke liye `< 50`, aur `ABS` bhoolna, jisse har woh card chhup jaata hai jis par kam charge hua. Aakhri galti agency ka paisa dubati hai, isliye use sabse pehle test karo.
