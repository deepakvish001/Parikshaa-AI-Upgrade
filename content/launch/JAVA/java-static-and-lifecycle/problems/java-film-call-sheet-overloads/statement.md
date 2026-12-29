Write the class `CallSheet` with static methods all named `call`, returning a `String`, so that:

- a primitive `byte`, `short`, `char` or `int` gives `int:v`;
- a primitive `long` gives `long:v`;
- an `Integer` object gives `box:v`;
- any other single object (`Long`, `Character`, `String`, ...) gives `obj:v`;
- **no** `int` values, **two or more** `int` values, or an `int[]` of any length give `group:c:s`, with `c` the count of numbers and `s` their sum.

`v` is the value as Java joins it to text; a `char` going to `int:` shows its code number. The sum may not fit in an `int`.
