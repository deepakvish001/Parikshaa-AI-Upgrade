On a film set every take needs the lights. They must be switched off after the take, **however the take ends**.

**Write the function `shoot(set)`.** It does this:

1. Call `set.lightsOn()`.
2. Call `set.roll()`. It either returns a text or throws an `Error`.
3. If it returned a text, the result of `shoot` is that text.
4. If it threw an error whose `name` is `"PowerCut"`, `shoot` does not handle it: the same error goes on to the caller.
5. If it threw any other error, the result is `"retake: "` followed by the error's message.
6. In every case call `set.lightsOff()` after the roll.
7. After the lights are off, ask `set.overtime()`. If it is `true`, the result is `"pack up"`. It **replaces** the text, the retake and even the power cut.

The set is written for you. It records every call, and the program prints the record and what came out of `shoot`.
