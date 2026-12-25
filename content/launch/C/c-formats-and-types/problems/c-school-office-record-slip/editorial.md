## Problem

**Which format letter goes with each value of the slip?**

```text
Input                    Output
1                        17 R kabir 500 255
17 R kabir 500 255 1.5   ff 377 1.500000 1.500000e+00
```

The roll is a `long` and uses `%ld`. The house is one `char`, `%c`, and the name is a string, `%s`. The locker 255 prints as `255`, `ff` and `377` with three different letters.

## Understand The Problem

- The same locker value is printed three times, in base 10, 16 and 8.
- The same distance is printed twice, in two forms.

> **Note:** the letter only chooses how a value is shown; it does not change the value.

## Coming Up With The Solution

### Example 1: one value in three bases

Take locker 64 and distance 0.25. `%u` prints `64`. `%x` prints `40`, because 4 times 16 is 64. `%o` prints `100`, because 64 is 8 times 8. `%f` prints `0.250000` and `%e` prints `2.500000e-01`, which means 2.5 divided by 10.

**Why this example?** all the number letters can be compared side by side.

### Brute force

You could find the digits of every number by dividing again and again. It is a lot of code, and `printf` already knows how to do it.

### Optimal

`printf` cannot see the types of the values you pass. It trusts the letters in the format. So match them: `%ld` for `long`, `%lld` for `long long`, `%u` for `unsigned int`, `%x` and `%o` for the same unsigned value in base 16 and 8, `%c` for a `char`, `%s` for a string, `%f` and `%e` for a `double`. A wrong letter is not a small error: the behaviour is undefined.

## Writing The Solution

Read the input, call `print_slip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `%d` for everything. A large fund loses its high part and a large locker code turns negative.

**Read the type first, then pick the letter.**
