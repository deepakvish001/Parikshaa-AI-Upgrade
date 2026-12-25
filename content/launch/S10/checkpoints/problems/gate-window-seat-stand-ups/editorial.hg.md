## Samasya

**Gino ki sabke board karte waqt baithe hue passengers kitni baar khade hote hain.**

```text
Input   Output
5       2
3 B
3 A
3 D
3 E
7 F
```

Seat `3 A` window par hai aur `3 B` pehle se bhari hai, to ek insaan khada hota hai. Seat `3 E` aur aisle ke beech bhari seat `3 D` hai, to ek aur. Total 2.

## Samasya samjho

- Passenger par sirf uski apni row aur apni side ka asar padta hai.
- Sirf wahi khade hote hain jo nayi seat se zyada aisle ke paas baithe hain.
- Ek insaan do baar khada ho sakta hai, aur har baar gina jaata hai.

> **Note:** Ek row me sirf chhe seats hain, isliye row ke baare me bahut kam yaad rakhna padta hai.

## Hal tak pahuncho

### Example 1: ek row ki ek side aisle se bharna

Order lo `5 C`, `5 B`, `5 A`. `C` aaram se baithta hai. `B` ke liye `C` wala khada hota hai: total 1. `A` ke liye `B` aur `C` dono khade hote hain: total 3. `C` wala do baar khada hua.

**Kyun ye example?** Isse dikhta hai ki hum stand-ups ginte hain, alag-alag log nahi.

### Brute force

Har passenger ke liye saare pehle wale passengers dekho aur raaste wale gino. 60000 passengers par ye karib 1.8 billion pairs hain, bahut slow.

### Optimal

Har row ke liye chhe bits ka bitmask rakho. Naye passenger ke liye kaam ki seats uske letter se tay hain: `A` ke liye `B` aur `C`, `B` ke liye `C`, `E` ke liye `D`, `F` ke liye `D` aur `E`, aur `C` aur `D` ke liye koi nahi. Un me se kitne bits set hain wo gino, phir nayi seat ka bit set karo. Har passenger par constant kaam hota hai.

## Code likho

Input padho, `standUps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gate-window-seat-stand-ups-run]]

Time complexity O(p) hai aur extra space O(rows) hai.

Aam galti: usi side ke sab logon ko gin lena. Window wala passenger aisle ke paas baithne wale ke liye khada nahi hota.

**Jab sirf kuch purani cheezein matter karein, to bas unhe ek chhote mask me rakho.**
