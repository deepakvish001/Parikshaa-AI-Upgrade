Shifts cause more wrong answers than any other bit operator. Every trap here has the same root: **the type of the left side decides the width of the shift**, and the literal `1` is a 32-bit `int` in C++ and in Java.

**Trap 1: `1 << 31` and `1 << 40`.**

- `1 << 31` lands on the sign bit. In Java it is −2147483648. In C++ it was undefined behaviour before C++20, and it is −2147483648 from C++20. Either way it is not 2^31 = 2147483648.
- `1 << 40` shifts by more than the width. In C++ a shift count of 32 or more on an `int` is **undefined behaviour**: the compiler may give 256, 0 or anything else, and the answer can change with `-O2`. Java takes the count mod 32 (it uses only the low 5 bits of the count), so `1 << 40` is `1 << 8` = 256, with no warning. For a `long`, Java takes the count mod 64.
- **The fix: make the 1 a 64-bit number before it moves.** Write `1LL << 40` in C++ and `1L << 40` in Java. `(long long)(1 << 40)` is too late, because the shift has already happened in 32 bits.
- The same goes for every mask: `x |= 1LL << i`, `x & (1LL << i)`, and the range mask `((1LL << len) - 1) << l`.
- `1LL << 63` lands on the sign bit of a `long long`. It is `LLONG_MIN`, negative (and undefined before C++20). If you truly need bit 63, use `1ULL << 63` with `unsigned long long` in C++; in Java `1L << 63` is `Long.MIN_VALUE`. Most problems keep values below 2^63, so bits 0 to 62 are enough.

**Trap 2: `>>` on a negative number.** Right shift of a signed number copies the sign bit into the top. This is an **arithmetic shift**: −20 >> 2 = −5, and −1 >> 31 = −1. It is defined in Java, and in C++ from C++20 (GCC and Clang always did it). If you want 0s to come in from the top, a **logical shift**, Java has `>>>`: −20 >>> 2 = 1073741819. C++ has no `>>>`: cast to an unsigned type first, `(unsigned)x >> 2`. A loop like `while (x != 0) { ...; x >>= 1; }` never ends for a negative x with `>>`: x gets stuck at −1. Use `>>>` in Java or an unsigned type in C++.

**Trap 3: `>>` is not division for negative numbers.** −21 >> 2 = −6, because the shift rounds down. −21 / 4 = −5, because division rounds toward 0. For x ≥ 0 the 2 agree.

**Trap 4: small types become `int` first.** Before any bit operator, `byte`, `short` and `char` in Java, and `char`, `signed char` and `short` in C++, are promoted to `int`, and a signed one keeps its sign. So a Java `byte b = (byte) 0xF0`, which is −16, gives `b >> 4` = −1, not 15: the sign bits came along. Mask first: `(b & 0xFF) >> 4` = 15. The same with `short`: `(short) 40000` is −25536, and `s & 0xFFFF` gives 40000 back. Java's `char` is an unsigned 16-bit type, so it promotes without a sign.

**Trap 5: the count must be from 0 to width − 1.** A negative count, or a count of 64 on a `long long`, is undefined in C++. Java takes it mod 64 for a `long`, which is defined but almost never what you meant.

The shift program below prints each case once, in C++ and in Java, with the same output. Line 6 shows what Java's `1 << 40` really is, `1 << (40 & 31)` = 256. The C++ program cannot print `1 << 40` itself, because that line would be undefined. Read each line of output and say first what you expect.
