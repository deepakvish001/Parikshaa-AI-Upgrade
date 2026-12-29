`n` trays ek line me hain, aur tray `i` wale coin ki value `value[i]` hai. Tray `l` se tray `r` tak ki walk me guide kisi coin par tab **rukti** hai jab uski value **is walk me ab tak dekhe har coin se strictly zyada** ho. Isliye tray `l` par wo hamesha rukti hai.

`q` events hote hain:

- `1 i x`: tray `i` wale coin ki value `x` ho jaati hai.
- `2 l r`: tray `l` se tray `r` tak ek walk.

**Har type 2 event ke liye stops ki ginti batao.**

Function `countStops(value, events)` likho (Python aur C me: `count_stops`) jo gintiyan isi kram me lautaye.
