The railway wants to store its reservation chart in less memory. The chart has `m` columns (seat numbers, fares, delays, ...). All numbers of one column are stored with the **same** type.

The allowed types, in this order, are: `u8`, `i8`, `u16`, `i16`, `u32`, `i32`, `i64`. They stand for `uint8_t`, `int8_t`, `uint16_t`, `int16_t`, `uint32_t`, `int32_t` and `int64_t` of C.

For each column choose the **first type in this order that can hold every number of the column**.

**Write the function `int pick_type(const int64_t *v, int k)`** that returns the position (from 0) of that type in the program's table `types`.

The program reads each column, calls your function, and prints the type's name and the bytes the column needs (`k` times the size of the type). At the end it prints the bytes of all columns together.
