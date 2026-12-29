Write the class `WaitingRoom` with `void arrive(String name, int danger, Integer checked)` and `String call()`.

Each patient has a danger level 1 to 5 and the minute a nurse last checked them; `checked` is `null` if never. `call()` removes the next patient and returns the name, or `null` if nobody waits.

The next patient has the **highest danger**. Among equals, **never checked** come first; then the one checked **longest ago** (smallest minute). Remaining ties go to the alphabetically first name. All names are different. Minute `0` is a real time, not "never".

The program reads `-` as `null` and prints `none` for `null`.
