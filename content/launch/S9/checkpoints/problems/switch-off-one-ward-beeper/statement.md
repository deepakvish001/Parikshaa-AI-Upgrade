A ward has `n` machines. Machine `i` beeps every `a[i]` seconds, and all of them beeped together at second `0`. The **pattern** of the ward repeats every `L` seconds, where `L` is the smallest positive time at which all machines beep together again.

The night nurse may switch off **exactly one** machine. The new pattern repeats every `L'` seconds, and `L / L'` tells her how many times shorter it became.

**Find the machine that makes `L / L'` as large as possible.** If several machines give the same value, take the one with the smallest number.

Write the function `bestSwitch(n, a)` (in Python and C: `best_switch`) that returns the machine's number (from 1) and the value `L / L'`.
