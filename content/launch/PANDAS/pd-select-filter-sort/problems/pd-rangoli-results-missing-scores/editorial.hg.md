## Samasya

**Jab bina marks wali entries aage hon aur ties do baar tootein, to line kaise banti hai?**

```text
Input     Output
1         2:NaN 9:90 4:70
3
4 70 30
2 ? 50
9 90 45
```

Sample 1 mein entry 2 ka score nahi hai aur wo sabse pehle aati hai. Marks wali entries 90 se 70 ki taraf aati hain.

## Samasya samjho

- Missing ka matlab zero nahi: wo 100 score se bhi upar jaati hai.
- Score neeche ki taraf, minutes aur entry number upar ki taraf.
- Table ki apni values waisi hi rehni chahiye.

> **Note:** mili juli directions wali teen keys ko directions ki list chahiye.

## Hal tak pahuncho

### Example 1: top par tie

Entry 5 ka score 80, 25 minute; entry 2 ka 80, 25 minute; entry 7 ka 80, 20 minute; aur entry 9 bina marks. Entry 9 pehle. Baaki sab 80 hain, to minutes faisla karte hain: 20 wali entry 7 agli. Entry 5 aur 2 phir tie hain, to chhota number 2, 5 se pehle. Board hai 9, 7, 2, 5.

**Kyun ye example?** chaaron rules ek ek baar lagte hain.

### Brute force

Entries ko ek ek karke nayi list mein daalo, har ek ko us pehli entry se pehle jise wo harati hai. Lamba compare function aur lagbhag n guna n steps lagte hain.

### Optimal

`sort_values` ko list `score`, `minutes`, `eid` aur directions `False`, `True`, `True` ke saath call karo. Missing values default mein dono directions mein ant mein rehti hain, isliye `na_position="first"` maango. Missing score wali rows phir bhi baaki keys se lagti hain.

## Code likho

Input padho, `board_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: missing scores mein 0 ya bada number bhar dena; isse print hone wala data badal jaata hai. Ek aur galti default position par bharosa karna hai.

**Sort karne ke baad nahi, pehle missing values ke baare mein socho.**
