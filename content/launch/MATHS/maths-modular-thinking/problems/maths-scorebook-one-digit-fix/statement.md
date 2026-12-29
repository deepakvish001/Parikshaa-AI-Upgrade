A valid code is a **multiple of 11** (remainder `0` when divided by 11). The typed code has exactly one wrong digit.

**Count the fixes of the typed code.** If there is none, the answer is `0`.

- A **fix** replaces the digit at one position with a **different** digit so that the new number is a multiple of 11.
- The first digit of a code is never `0`, so a fix may not put `0` there.
- Two fixes are different if they change different positions or write different digits.

Write the function `waysToFix(code)` (in Python and C: `ways_to_fix`) that returns the count. The code is given as text.
