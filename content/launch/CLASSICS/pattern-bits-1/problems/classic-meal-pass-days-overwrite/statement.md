**Replace the bits `i` to `j` of the number `old` with the number `new`, and leave every other bit as it was.** Bit `0` of `new` goes to bit `i`, bit `1` to bit `i + 1`, and so on up to bit `j`. A bit of the range where `new` has `0` must become `0`, even if it was `1` before.

Days are bits `0` to `30`. You get `t` separate cases.

Write the function `putDays(old, new, i, j)` that returns the new number for one case. In Python and C its name is `put_days`. In Java, C++ and JavaScript the second argument is called `plan`.
