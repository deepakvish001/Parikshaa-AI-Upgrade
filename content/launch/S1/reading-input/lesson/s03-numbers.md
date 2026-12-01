In C++, `cin >> x;` reads the next number into `x`. You can chain reads: `cin >> a >> b >> c;` reads three numbers, in that order. In Java, call `in.nextInt()` once per number.

Because the reader skips spaces **and** newlines, the same code reads `14 9` on one line or `14` and `9` on two lines. You do not need to know where the line breaks are, only the **order** of the values.

**Read into the right type.** If a value can be up to 4·10^9, read it straight into `long long` (C++) or with `in.nextLong()` (Java). Reading it into an `int` first breaks it before you have even used it.

The table above lists the read for each type. Keep it open while you solve this chapter's problems.
