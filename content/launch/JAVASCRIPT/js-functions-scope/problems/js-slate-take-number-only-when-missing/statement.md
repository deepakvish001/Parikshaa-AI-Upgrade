On a film set a slate is shown before every take. The script girl keeps the take numbers, and she must be asked **only when nobody says the number**. Every question uses up one number.

**Write the function `makeSlate(nextTake)`.** It returns a function `slate(scene, take, label)` that returns the string `label take=take`.

- If `take` is not passed (or is `undefined`), it is `nextTake(scene)`, asked once in that call.
- If `label` is not passed (or is `undefined`), it is the scene, a `/` and the final `take`, such as `7/2`.
- Every other value is kept exactly as passed, including `0` and `null`.

The program makes one slate for each of two camera units. It prints what each call returns and, at the end, how many times each unit's `nextTake` was called.
