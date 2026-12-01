**Step 3** is to write the code. Start with pseudocode: short lines in plain words, with no syntax to fight.

```
read n and the array a
even = 0, odd = 0
for each x in a:
    if x is even: even += 1
    else: odd += 1
print even * (even - 1) / 2 + odd * (odd - 1) / 2
```

If the pseudocode is right, the real code is a translation. Keep it clean:

- **1 helper function per idea.** `countBrute` and `countFast` each do 1 job; `main` only reads and prints.
- **Clear names.** `even` and `odd` say what they hold; `c1` and `c2` do not.
- **Keep the brute force** in the file. Step 4 needs it.
- **Pick types from the limits.** The count can pass 2^31, so use `long long` in C++ and `long` in Java.
- **Test parity with `x % 2 == 0`.** It is right for negative numbers too.

The program runs both functions on `3 8 5 2 7 4`. 3 numbers are even and 3 are odd, so each group gives 3 pairs, and the answer is 6.
