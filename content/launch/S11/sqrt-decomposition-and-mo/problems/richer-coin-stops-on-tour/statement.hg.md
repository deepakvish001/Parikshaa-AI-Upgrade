Ek coin museum me `n` trays ek line me hain, aur tray `i` wale coin ki value `value[i]` hai.

Ek guide tray `l` se tray `r` tak chalti hai aur har tray ko kram se paar karti hai. Wo kisi coin par tab **rukti** hai jab uski value **is walk me ab tak dekhe har coin se strictly zyada** ho. Isliye tray `l` par wo hamesha rukti hai.

Coins ki value beech-beech me dobara bhi lagti hai. `q` events ek ke baad ek hote hain:

- `1 i x`: tray `i` wale coin ki value `x` ho jaati hai.
- `2 l r`: tray `l` se tray `r` tak ek walk.

**Har type 2 event ke liye stops ki ginti batao.**

Function `countStops(value, events)` likho (Python aur C me: `count_stops`) jo gintiyan isi kram me lautaye.
