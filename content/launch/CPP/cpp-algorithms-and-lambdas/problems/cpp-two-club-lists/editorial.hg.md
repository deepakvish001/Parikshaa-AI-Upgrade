## Samasya

**Repeat wale numbers ki do sheets ko chaar tareekon se kaise compare karen?**

```text
Input     Output
4 3       5 28
5 2 5 9   2 7
5 7 2     2 14
          3 21
```

Roll 5 drama sheet par do baar aur music sheet par ek baar hai: `either` mein do baar, `both` mein ek, `onlyDrama` mein ek aur `unmatched` mein ek.

## Samasya samjho

- Repeat asli entry hai, har slot ke liye ek.
- Sheets unsorted aati hain.
- Har list ki sirf length aur sum print hote hain.

> **Note:** chaaron rules ginti ke baare mein hain, sirf hone ke baare mein nahi.

## Hal tak pahuncho

### Example 1: doosri sheet par zyada copies

Drama 3 8 aur music 8 8 3 8 lo. Sort karke 3 8 aur 3 8 8 8. Number 8 ka `x = 1` aur `y = 3`: `either` ko teen 8, `both` ko ek, `onlyDrama` ko koi nahi aur `unmatched` ko do. Number 3 dono par ek baar hai, isliye sirf `either` aur `both` mein.

**Kyun ye example?** doosri sheet par copies zyada hain, jahan "only drama" aur "unmatched" alag nikalte hain.

### Brute force

Map se dono sheets par har number gino aur rules lagao. Chalta hai, par rules khud likhne padte hain. Har entry ke liye doosri sheet mein dhoondna quadratic hai aur 60000 entries ke liye bahut slow.

### Optimal

Set algorithms do sorted ranges par saath saath chalte hain, isliye pehle dono sheets sort karo. `set_union`, `set_intersection`, `set_difference` aur `set_symmetric_difference` repeats ko theek chaaron rules jaise ginte hain. Har ek output iterator mein likhta hai; `back_inserter` se vector badhta hai. Sort ke baad har call ek linear pass hai.

## Code likho

Input padho, `compareLists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: pehle repeats hata dena, ya union ke liye `merge` lagana, jo `x + y` copies rakhta hai.

**Pehle sort karo, phir set algorithms ko copies ginne do.**
