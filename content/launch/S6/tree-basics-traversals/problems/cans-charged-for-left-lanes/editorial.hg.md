## Samasya

**Har aakhri ghar ke liye cans guna raaste ki left galiyan, sab jodo.**

```text
Input           Output
7               19
1 2 3 4 5 6 7
```

4 cans wala ghar do left galiyon se milta hai, 5 aur 6 wale ek-ek se, aur 7 wala kisi se nahi. To 8 + 5 + 6 = 19.

## Samasya samjho

- Aakhri ghar ka number uske cans hain, aur `-1` yaani gali nahi.
- Raaste ki har left gali gini jaati hai, sirf aakhri nahi.
- Jis ghar se gali aage jaati hai use cans nahi chahiye.

> **Note:** Charge mandir wale ghar se poore raaste par depend karta hai.

## Hal tak pahuncho

### Example 1: pehle aane wali left gali

`9 2 -1 -1 5 7` lo. Mandir wale ghar se left 2, 2 se right 5, aur 5 se left 7 cans wala ghar. Raaste me do left galiyan hain, to porter ko 14 milte hain. 9, 2 aur 5 aakhri ghar nahi hain.

**Kyun ye example?** Raasta left, right, left jaata hai, to beech me right gali hone par bhi dono left galiyan gini jaati hain.

### Brute force

Har aakhri ghar se mandir tak wapas chadho aur har left gali par uske cans jodo. Gehre gaon me ye gharon se kai guna kaam hai, aur parents bhi rakhne padte hain.

### Optimal

Mandir wale ghar se neeche chalo aur ab tak ki left galiyon ki ginti saath le jao. Left child ko ginti plus 1 milti hai, right child ko wahi ginti. Aakhri ghar par cans guna ginti jodo. Har ghar ek baar dekha jaata hai.

## Code likho

Input padho, `porterBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cans-charged-for-left-lanes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: right gali ke baad ginti ko zero karna, ya har aakhri ghar ka sirf ek baar charge lena.

**Raaste ki baat argument bankar neeche jaati hai.**
