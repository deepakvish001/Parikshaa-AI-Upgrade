## Problem

**How can one name `Parcel<T>` follow one rule for numbers and other rules for `bool` and `string`?**

```text
Input           Output
4               NUMBER -45 2 2
ONE i -45       EXPRESS 25
ONE b 1         NAME ASHA 4 8
ONE s asha      BAG 35
BAG b 3 1 0 0
```

-45 is a number with 2 digits. `true` is express mail. The name is written in capitals and costs 2 for each letter. The bag of three answers adds 25, 5 and 5.

## Understand The Problem

- The type of the item decides the rule, and the program picks the type from the letter.
- A `bool` is a kind of number in C++, so the general template accepts it silently.
- A bag uses only `fee`, many times.

> **Note:** the minus sign is not a digit, and 0 has one digit.

## Coming Up With The Solution

### Example 1: what the compiler picks

`Parcel<int>::fee(-700)` has no special version, so the general one runs: the text is -700, four characters, one of them the sign, so 3. `Parcel<bool>::fee(false)` matches the specialisation and gives 5.

**Why this example?** the choice is made while compiling, from the type alone.

### Brute force

Write `feeForInt`, `feeForBool` and `feeForName` and choose by hand. It works, but `handle<T>` could not be one function, because it would not know which name to call.

### Optimal

The general template uses `to_string` and removes the sign from the count. Then `template <> struct Parcel<bool>` and `template <> struct Parcel<string>` replace the whole class for those two types. A specialisation shares nothing with the general one, so both functions are written again.

## Writing The Solution

Make one `Parcel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length).

Common mistake: leaving out the `bool` version; the code still compiles and prints `NUMBER 1 1` for express mail.

**Write the common rule once, and specialise only the types that differ.**
