**Write the function `int pick_type(const int64_t *v, int k)`.** It returns the position (from 0), in the program's table `types`, of the **first type that can hold every one of the `k` numbers** of a column.

The allowed types, in this order, are: `u8`, `i8`, `u16`, `i16`, `u32`, `i32`, `i64`. They stand for `uint8_t`, `int8_t`, `uint16_t`, `int16_t`, `uint32_t`, `int32_t` and `int64_t` of C.

There are `m` columns, and all numbers of one column are stored with the **same** type. The program reads each column, calls your function, and prints the type's name and the bytes the column needs (`k` times the size of the type). At the end it prints the bytes of all columns together.
