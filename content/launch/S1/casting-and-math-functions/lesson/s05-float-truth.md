A `double` stores a number in binary, and most decimal fractions, like 0.1, have no exact binary form, the same way 1/3 has no exact decimal form (0.3333…). So the computer stores the closest value it can:

```text
0.1 + 0.2  →  0.30000000000000004
```

Java prints this by default; C++ shows it with `setprecision(17)`. Three rules follow:

1. **Never compare doubles with `==`.** `0.1 + 0.2 == 0.3` is false. (When you learn `if`, compare with a small tolerance instead.)
2. **Do not count or handle money in doubles.** Use whole numbers: rupees, or paise as whole numbers.
3. **Avoid printing values that end exactly in 5 at the rounding place.** For example, 2.675 printed with 2 decimals gives `2.67` in C++ and `2.68` in Java, because the stored value is a tiny bit off and the two languages round it differently. Rounding a negative half differs too: C++ `round(-2.5)` is -3, Java `Math.round(-2.5)` is -2.

> **Note:** Most "print with 2 decimals" problems are designed so this never matters. If two languages disagree in your own tests, think "floating point" first.
