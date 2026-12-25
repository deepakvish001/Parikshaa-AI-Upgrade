## Problem

**How do you turn typed text into a number and tell apart wrong text from a number that is out of range?**

```text
Input      Output
3          OK 245
0 500      RANGE
<  245 >   RANGE
0 500
<-3>
0 500
<501>
```

`  245 ` is good and inside 0 to 500. The texts `-3` and `501` are good but outside the range.

## Understand The Problem

- Shape comes first: a bad text is `BAD` whatever its digits say.
- The range can be as wide as `long long` itself, so an extra type gives no room.

> **Note:** there is one more negative number than positive numbers in `long long`.

## Coming Up With The Solution

### Example 1: the smallest `long long`

For `-9223372036854775808` the sign sets the limit to 9223372036854775808. The digits are collected in an unsigned variable, and every step first checks that the next one stays within the limit. The last step lands exactly on it. The result is turned into `-(mag - 1) - 1`, which never leaves the signed range.

**Why this example?** `-mag` done in `long long` would overflow here.

### Brute force

Cut out the digits, remove leading zeros, and compare them with the limits as strings. It works but needs care with signs and lengths.

### Optimal

Skip spaces, read one sign, require a digit. Read all digits; before adding one, test `mag > (limit - d) / 10` and only note that the number is too big. Skip the trailing spaces. If anything is left, the text is bad. Only then judge the range.

## Writing The Solution

Read the input, call `read_meter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: returning `RANGE` in the middle of the digits, or adding first and checking for a negative result afterwards, which is already undefined.

**Check before you multiply, and finish reading before you judge.**
