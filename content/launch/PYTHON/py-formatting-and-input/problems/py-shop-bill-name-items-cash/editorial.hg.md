## Samasya

**Line ko naam, kitne bhi daam aur cash mein kaise todein?**

```text
Input               Output
2                   asha 3 100 51
asha 40 100 9 200   ravi 0 0 50
ravi 50
```

`asha` ke daam 40, 100 aur 9 hain, sabse mehnga 100 hai, aur 200 minus 149 hota hai 51.

## Samasya samjho

- Sirf dono siron ka matlab fixed hai.
- Daam zero bhi ho sakte hain, aur tab `max` ke paas chunne ko kuch nahi.

> **Note:** `split` se mile words tab tak text hain jab tak `int` na banao.

## Hal tak pahuncho

### Example 1: chhoti si kharidari

`neha 15 8 30` lo. Words hain `neha`, `15`, `8`, `30`. `name` ko pehla milta hai, `cash` ko aakhri, aur star `15` aur `8` ikatthe karta hai. 2 saaman hain, sabse mehnga 15, aur change 30 minus 23 yaani 7.

**Kyun ye example?** isse dikhta hai ki teeno naamon ko kaunse words milte hain.

### Brute force

Index ko doosre word se aakhri se pehle tak chalao, khud gino, jodo aur sabse bada rakho. Sahi hai, par loop ki limits ek se galat hona aasaan hai.

### Optimal

Python list ko naamon mein unpack kar sakta hai. Star wala naam wo sab leta hai jo baaki naam chhod dete hain, isliye `name, *words, cash` ko sirf do words chahiye aur beech mein kitne bhi ho sakte hain. Beech ko numbers banao, phir `len`, `sum` aur `default=0` wala `max` lagao. `print(*result)` star ko ulta use karta hai aur values spaces ke saath print karta hai.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(length of the line) hai aur extra space O(length of the line) hai.

Aam galti: words ka maximum lena, jahan `"9"` `"100"` se bada hota hai.

**Siron ko naam do aur beech star ko de do.**
