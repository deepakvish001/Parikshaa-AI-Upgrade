- **Floor** means "round down": the full groups only. For positive whole numbers, `a / b` **is** the floor. 130 / 40 = 3.
- **Ceil** means "round up": enough groups for everyone. 130 students at 40 seats need 4 buses, not 3.

The integer formula for ceil, for positive `a` and `b`:

**ceil(a / b) = (a + b − 1) / b**

Why it works: adding `b − 1` pushes any leftover over the next multiple of `b`, but never pushes an exact multiple over. For 120 and 40: (120 + 39) / 40 = 159 / 40 = 3, which is right, because 120 students fill exactly 3 buses. For 130: 169 / 40 = 4.

**Rounding to the nearest** whole number, for positive values: `(a + b / 2) / b`. For 7 / 2 = 3.5 this gives (7 + 1) / 2 = 4.

Why not `ceil((double) a / b)`? It usually works, but it brings doubles in where none are needed, and for very large values a double may not be exact. **The integer formula is exact, every time.**
