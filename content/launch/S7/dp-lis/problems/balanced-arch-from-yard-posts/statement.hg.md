Wo sabse lamba subsequence nikaalo jo peak tak strictly badhe aur phir strictly ghate, aur peak ke dono taraf barabar elements hon.

Ek line me `n` posts hain, heights `h[1], ..., h[n]`. Tum kuch posts chunte ho aur unhe **line ke order me** rakhte ho.

- Chuni heights **ek top post tak strictly badhein aur phir strictly ghatein**.
- Arch barabar hona chahiye: **top se pehle utni hi posts jitni uske baad**. Akeli post bhi arch hai.

**Aise arch ki sabse zyada posts ki ginti aur uski top post ki line position return karo.** Agar kai top posts se ye ginti mile, to sabse chhoti position lo.

Function `bestArch(n, h)` likho (Python aur C me: `best_arch`) jo size aur position lautaye.
