In maths you write 20 ≤ temp ≤ 30. **In code you must write two comparisons joined by `&&`:**

```text
20 <= temp && temp <= 30
```

Writing `20 <= temp <= 30` is a trap:

- In **C++** it compiles, but it means `(20 <= temp) <= 30`. The first part gives `true` or `false`, which C++ treats as 1 or 0, and 1 or 0 is always `<= 30`. So the condition is **always true**, even for 99.
- In **Java** it is a compile error, because you cannot compare a `boolean` with a number.

Outside a range is the NOT of inside: `temp < 20 || temp > 30`. Example 3 prints `Not pleasant` for 31. Test a range with the two ends (20 and 30), one just outside each end (19 and 31) and one in the middle.
