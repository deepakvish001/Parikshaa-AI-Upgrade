The assistant on a film set calls people with one method name, `call`, but for different kinds of values. Each version writes a different note.

**Write the class `CallSheet` with static methods named `call`, all returning a `String`, so that:**

- a value of the primitive type `byte`, `short`, `char` or `int` gives `int:v`;
- a value of the primitive type `long` gives `long:v`;
- an `Integer` object gives `box:v`;
- any other single object (`Long`, `Character`, `String`, ...) gives `obj:v`;
- **no** `int` values, **two or more** `int` values, or an `int[]` array of any length give `group:c:s`, where `c` is how many numbers there are and `s` is their sum.

Here `v` is the value as Java joins it to text; a `char` that goes to `int:` shows its code number. The sum may not fit in an `int`.

The program that reads the input, converts the types and calls `call` is written for you.
