## Samasya

**Block par opening fee ho, to `s` ko sabse kam keemat me `t` banao.**

```text
Input   Output
abcd    4
ad
3 2 1
```

bc ko ek block me hataana 4 ka hai, jabki do alag hataav 6 ke padte.

## Samasya samjho

- Badalna har letter par `r` ka hai.
- Block ek baar `o` aur har letter par `e` deta hai.
- Rakhe hue letters muft hain.

> **Note:** Badalne ki jagah hataana aur jodna bhi ho sakta hai, table dono dekhti hai.

## Hal tak pahuncho

### Example 1: ek block ya do

kkaabb ko kk banana ho, o = 3 aur e = 1. aabb ek saath hataana 7 ka hai. aa aur phir bb do blocks me 10 ka.

**Kyun ye example?** Isse dikhta hai ki khula block yaad rakhna kaam ka hai.

### Brute force

Har step par har block lambai try karo, bina memory. Ye exponential badhta hai.

### Optimal

Har prefix jodi ke liye best keemat, hataaye block ke andar khatam hone wali best keemat, aur jode block ke andar wali best keemat rakho. Hataav ya to block ko e me badhata hai, ya upar wali best keemat se o + e me naya kholta hai. Jod bhi left se isi tarah. Best keemat rakhne ya badalne, hataav aur jod me sabse chhoti hai. Ek row kaafi hai.

## Code likho

Input padho, `editCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guest-list-fix-in-blocks-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: jodi ke liye sirf sabse sasta raasta aur uska aakhri step yaad rakhna. Khule block wala thoda mehnga raasta baad me jeet sakta hai.

**Jab keemat is par tiki ho ki kuch pehle se khula hai, to "khula" ko apni table do.**
