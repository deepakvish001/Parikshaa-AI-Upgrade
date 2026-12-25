## Samasya

**Record ka har member kahan baithta hai, aur behtar order use kaise chhota karta hai?**

```text
Input             Output
3                 24 16
tag char 1        weight 0
weight double 1   pin 8
pin int 1         tag 12
```

`tag` byte 0 leta hai, `weight` ko byte 8 tak rukna padta hai, `pin` 16 se shuru hota hai, aur 20 round hokar 24 banta hai. `weight` pehle rakho to record 16 ka hai.

## Samasya samjho

- Type size tay karta hai ki member kahan shuru ho sakta hai; count bas use lamba karta hai.
- Ant bhi round up hota hai, taaki array ka agla record bhi sahi jagah shuru ho.
- Yahan sizes statement deta hai; asli compiler alag sizes le sakta hai.

> **Note:** 9 `char` ke array ka alignment phir bhi 1 hai.

## Hal tak pahuncho

### Example 1: ek chhoti slip

`char`, `int`, `char` lo. Pehla byte 0 hai. `int` 1 par shuru nahi ho sakta, isliye 4 par hota hai aur 8 par khatam. Aakhri `char` 8 par hai, 9 par khatam, aur record 12 tak round hota hai. `int` pehle rakho to offsets 0, 4 aur 5 hain, aur size 8.

**Kyun ye example?** wahi teen members chaar byte sasta padte hain.

### Brute force

Position ko fit hone tak ek ek byte aage badhao. Sahi hai par har padding byte par chalta hai.

### Optimal

Position ko `(pos + a - 1) / a * a` se round up karo. Ek baar layout karo, phir alignment bade se chhote sort karo. Har member ka size uske alignment ka multiple hai, isliye is order mein members ke beech gap nahi aata, sirf ant mein. `qsort` barabar elements ka order rakhne ka vaada nahi karta, isliye likhi position ko doosri key banao.

## Code likho

Input padho, `layout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: total size se sort karna, jisse lamba `char` array `int` ke aage aa jaata hai.

**Members ko alignment se lagao, is baat se nahi ki wo kitne bade hain.**
