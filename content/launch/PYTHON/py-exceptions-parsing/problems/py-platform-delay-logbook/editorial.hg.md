## Samasya

**Bikhre movement log se faults ki ginti aur har train ke totals kaise banayein?**

```text
Input                  Output
5                      good 3 bad 2
09:15 12951 ARR 7      delay 1
09:15 12002 DEP 0      order 1
09:10 12951 DEP 3      12002 1 0 0
09:40 12951 DEP 12     12951 2 19 12
10:00 12002 ARR late
```

Lines 1, 2 aur 4 good hain. Line 3 09:15 ki good line ke baad 09:10 kehti hai, to `order`. Line 5 mein delay `late` hai. Train 12951 ki 2 lines, total `7 + 12 = 19`, worst 12.

## Samasya samjho

- Order check sirf aakhri good line se compare karta hai.
- Ek hi minute ke do movements theek hain.
- Train number 5 digits ka text hai, isliye `00417` ke zeros rehte hain.

> **Note:** do-do digits wali `HH:MM` strings time ke order mein hi sort hoti hain.

## Hal tak pahuncho

### Example 1: bad line jo der ka time dikhati hai

Log mein `08:00 ... ARR 2`, phir `22:00 ... ARR x`, phir `08:30 ... DEP 4`. Doosri line `delay` se refuse hoti hai, to aakhri good time abhi bhi 08:00 hai. Isliye teesri line good hai, aur train ki 2 lines hain, total 6.

**Kyun ye example?** refuse hui line ko apne counter ke alawa kuch nahi badalna chahiye.

### Brute force

Saari good lines rakho, phir har train ke liye poori list par chal kar uske delays jama karo. Seedha hai, par 3000 alag trains par ye nabbe lakh steps hain, jabki ek pass sab dekh chuka tha.

### Optimal

Function `parse` pehle paanch rules check karta hai aur reason ke saath `ValueError` raise karta hai; order wala rule loop mein judta hai kyunki use aakhri good time chahiye. `except` branch sirf ginta hai. `else` branch tab chalta hai jab kuch raise na ho: ghadi aur train ka `[count, total, worst]` update hota hai. Ant mein reasons fixed order mein aur trains sorted print karo.

## Code likho

Input padho, `summarise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: delay ke liye `int()` par bharosa karna. Wo `-3` le leta hai, jo sirf digits se nahi bana.

**Bad lines sirf ginti mein aayein aur good lines hi asar karein, dono ko mat milao.**
