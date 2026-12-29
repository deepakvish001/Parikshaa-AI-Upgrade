**Write the function `const char *read_register(long long *entries, long long *total)`.** It reads entries of two whole numbers each, a **room** and the **minutes** late, until the input ends or a word gets in the way.

It puts the number of **complete** entries in `*entries` and the sum of their minutes in `*total`, and **returns why it stopped**:

- `"end"`: the input finished after a complete entry;
- `"junk"`: where a room number should be, there is a word;
- `"half"`: a room number was read, but no minutes followed it (the input finished, or a word came).

Reading stops at the first such point; whatever comes later is ignored. The program then prints the count, the sum, the average minutes with 2 digits after the point (`0.00` when there is no entry) and the reason.
