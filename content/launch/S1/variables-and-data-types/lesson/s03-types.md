The type decides **what** a box can hold and **how big** it can be. The table above lists the six you need in S1.

- **`int`** holds whole numbers up to about 2·10^9. Exactly, the largest `int` is 2^31 − 1 = 2147483647. Use it for counts, marks, ages, small prices.
- **`long long`** (C++) or **`long`** (Java) holds whole numbers up to about 9·10^18. Use it when a value can pass 2·10^9: big totals, products of two big numbers, populations.
- **`double`** holds numbers with a decimal point, like 36.6. It is close but not always exact, so avoid it for money in whole rupees or for counting.
- **`char`** holds **one** character in single quotes: `'A'`. Text in double quotes, `"A"`, is a string, not a char.
- **`bool`** (C++) or **`boolean`** (Java) holds `true` or `false`. Decisions in the next module use it.
- **`string`** (C++) or **`String`** (Java) holds text, like a name.

**Whole numbers stay whole.** In an `int`, 7 / 2 is 3. The part after the point is cut off, not rounded. You will learn more about this in the next chapters.
