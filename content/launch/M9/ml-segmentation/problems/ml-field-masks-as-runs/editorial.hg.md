## Samasya

**Masks ko runs mein aur wapas badlo, aur do bahut bade masks ki tulna sirf unke runs se karo.**

```text
Input     Output
3         0 2 1 1 2 2
E 2 4     0 1
1 0 0 1   1 1
1 1 0 1   1 0
D 3 2 3   5 5 2 0.250000
1 4 1
C 3 4
2 5 3
0 4 5 1
```

Columns se padhne par 1 1 0 1 0 0 1 1 milta hai, isliye code 0 se shuru hota hai. Tulna wale masks 8 dhaki jagahon mein se 2 share karte hain.

## Samasya samjho

- Runs ki even jagah 0s ginti hai, odd jagah 1s.
- Jo padhte ho usme `0` wale runs kahin bhi chalte hain, par jo likhte ho usme sirf sabse aage.
- Do khaali masks barabar hain, isliye unka IoU 1 hai.

> **Note:** COCO jaise datasets bhi masks ko columns se rakhte hain. Jo tool wahi numbers rows se padhe, wo error nahi, ajeeb dhaari wali picture dikhata hai.

## Hal tak pahuncho

### Example 1: nehar ke do tukde

Runs 1 4 3 aur 3 4 1. Ends 1, 5, 8 aur 3, 7, 8 hain, milakar 0, 1, 3, 5, 7, 8. Sirf 3 se 5 wala tukda dono mein 1 hai, isliye 2 pixels common hain. Areas 4 aur 4 hain, aur IoU 2/6 hai.

**Kyun ye example?** Isme ek chhoti line mein chaaron tarah ke tukde mil jaate hain.

### Brute force

Dono lists ko kholo aur pixel by pixel milao. 10^12 pixels par iske liye terabytes memory aur ghanton ka time chahiye.

### Optimal

Encode ke liye palte hue mask ko flatten karo, dekho padosi kahan alag hain, aur beech ki doori lo. Decode ke liye 0, 1, 0, 1 ko runs ke hisaab se repeat karo aur wapas palto. Tulna ke liye running sums lo, saare ends ek sorted list mein rakho aur unke beech ke tukde dekho. Tukde ke start par ya usse pehle mask ke kitne ends hain, isse value milti hai: odd yaani 1. Kharch runs par nirbhar hai, picture par nahi.

## Code likho

Har sawaal padho, teeno functions mein se jo chahiye use call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity encode aur decode ke liye O(H * W) aur compare ke liye O((n + m) log(n + m)) hai, aur extra space O(H * W + n + m) hai.

Aam galti: Sirf tukde se pehle wale ends ginna, aur jo theek uske start par hai use chhod dena. Tab har tukde ko abhi khatam hue run ki value mil jaati hai.

**Wahan kaam karo jahan kuch badalta hai, beech ka sab chhod do.**
