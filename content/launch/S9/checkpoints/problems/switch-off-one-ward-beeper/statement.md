**Find the machine to switch off that makes `L / L'` as large as possible.** If several give the same value, take the smallest number.

- There are `n` machines. Machine `i` beeps every `a[i]` seconds, and all beeped together at second `0`.
- `L` is the smallest positive time at which all machines beep together again.
- **Exactly one** machine is switched off. `L'` is the same time for the remaining machines.

Write the function `bestSwitch(n, a)` (in Python and C: `best_switch`) that returns the machine's number (from 1) and the value `L / L'`.
