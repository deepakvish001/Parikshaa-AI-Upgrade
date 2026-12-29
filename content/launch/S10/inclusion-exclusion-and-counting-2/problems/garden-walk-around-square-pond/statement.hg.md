`(0, 0)` se `(n, m)` tak ki wo walks gino jo blocked rectangle me kabhi na jaayein.

Patthar saare points `(x, y)` par hain jahan `0 ≤ x ≤ n` aur `0 ≤ y ≤ m`. Har kadam agle patthar par **east** (`x` 1 badhta hai) ya **north** (`y` 1 badhta hai) jaata hai.

Ek talaab har us patthar ko dhakta hai jiske liye `x1 ≤ x ≤ x2` aur `y1 ≤ y ≤ y2`. Dhake patthar par pair nahi rakh sakte.

**Talaab se bachne wali walks ki ginti lautao,** modulo `1000000007`.

Function `countWalks(n, m, x1, y1, x2, y2)` likho (Python aur C me: `count_walks`).
