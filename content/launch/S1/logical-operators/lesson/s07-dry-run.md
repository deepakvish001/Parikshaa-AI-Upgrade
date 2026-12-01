**Example 4: the leap-year rule.** A year is a leap year if it divides by 4 and not by 100, **or** if it divides by 400. In code:

```text
(year % 4 == 0 && year % 100 != 0) || year % 400 == 0
```

The slider checks 1900. It divides by 4 but also by 100, so the bracket is false; it does not divide by 400, so the whole rule is false.

| Year | `% 4 == 0` | `% 100 != 0` | bracket | `% 400 == 0` | leap |
|---|---|---|---|---|---|
| 2024 | true | true | true | false | true |
| 1900 | true | false | false | false | false |
| 2000 | true | false | false | true | true |
| 2023 | false | true | false | false | false |

These 4 years are the tests that matter: an ordinary leap year, a century that is not, a century that is, and an ordinary year.
