Input often comes as text that you must cut into tokens and turn into numbers: "rice=25;dal=-3", a line of words and numbers mixed, a version like "1.10.2". 2 jobs repeat every time.

**Job 1: cut the text into tokens.** Walk with an index. Skip separators, then take characters while they belong to the token. When the format has spaces inside a line, read the whole line (`getline` in C++, `readLine()` in Java), because `cin >>` and a tokenizer stop at the first space.

**Job 2: turn digits into a number.** Start with v = 0. For each digit d, do v = v * 10 + d. Before the digits there may be 1 sign, `+` or `-`. After them there must be nothing else, or the token is not a number.

The danger is **overflow**. A 32-bit `int` holds -2147483648 to 2147483647. "2147483648" is 1 too big, and v * 10 + d wraps around to a negative number without any error. There are 2 safe ways:

- **Check before you multiply.** With an `int`, stop when `v > (2147483647 - d) / 10`, because then v * 10 + d would pass the limit. This needs no bigger type.
- **Use a 64-bit value and stop early.** Keep v in a `long long` or `long`, and stop as soon as v passes 2147483648. v never grows past about 2·10^10, so even a 30-digit token cannot overflow the 64-bit value.

Then fix the sign. -2147483648 fits but +2147483648 does not, because the range is not symmetric. A clean way is to build the size first, allow up to 2147483648, and refuse exactly 2147483648 when there is no minus sign.

**What the library does.** `stoi` in C++ throws `out_of_range` on overflow and `invalid_argument` when there is no digit at all. But `stoi("12x")` returns 12 without any error: it stops at the first bad character. Pass a `pos` and check that it reached the end. In Java, `Integer.parseInt` throws `NumberFormatException` for overflow, for "12x" and for an empty string. Both accept a leading `+`.

**Worked example 3.** A kirana shop in Pune gets its stock changes by SMS: `rice=25;dal=-3;oil=+12;salt=2147483648;sugar=12x;tea=;ghee=-2147483648;atta=99999999999`. The program cuts the text at `;` and `=`, parses each value by hand, and prints the value or the reason it was refused. Beside it, the library result shows "exception" for the same 4 bad values. The good values add up to -2147483614, so the sum is kept in 64 bits.
