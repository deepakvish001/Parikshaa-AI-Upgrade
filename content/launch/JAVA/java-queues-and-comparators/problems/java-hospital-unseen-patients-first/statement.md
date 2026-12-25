In a hospital waiting room every patient has a danger level from 1 to 5 and the minute when a nurse last checked them. A new patient may not have been checked at all.

**Write the class `WaitingRoom`** with two methods. `void arrive(String name, int danger, Integer checked)` adds a patient; `checked` is `null` if no nurse has checked them. `String call()` removes the next patient and returns the name, or `null` if nobody is waiting.

The next patient has the **highest danger**. Among equal danger, patients **never checked** come first; after them, the one checked **longest ago** (the smallest minute). Remaining ties go to the name that is first alphabetically. All names are different. Minute `0` is a real time, not "never".

The program reads `-` as `null` and prints `none` when `call` returns `null`.
