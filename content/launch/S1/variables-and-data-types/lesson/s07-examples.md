**Example 1: make a variable and change it.** `chapatis` starts at 6 and is printed. Then it becomes 9 and is printed again. The output is 2 lines: `6` and `9`. Change the second value and predict the output before you run.

**Example 2: one variable of each type.** Each line prints one box. Two details make C++ and Java print the same thing. First, C++ prints a `bool` as `1` or `0` unless you send `boolalpha` first; Java prints `true` or `false`. Second, the char uses single quotes `'A'` and the string double quotes `"Indore"`.

**Example 3: the type decides the result.** For input `7 2`, `total` is 9 and `wrong` is 7 / 2 in `int`, which is **3**, not 3.5. Nothing crashes and no warning appears: the decimal part is simply dropped. The variable is called `wrong` because if the problem wanted 3.5, this would be the bug. You will see how to get 3.5 in the chapter on casting.

**Example 4** (in the big numbers section above) stores 2.8·10^9 in a `long long` / `long` and prints the largest `int`.
