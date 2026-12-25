A shop prepares bill templates. Some entries of a template are filled in advance, some are **blank** and are filled when the bill is made. A blank is the special value `HOLE`, which the program already defines.

**Write the function `partial(fn, ...preset)`.** It returns a new function. When that function is called with the arguments `later`:

- Every `HOLE` in `preset` is replaced by the next unused value of `later`, from left to right.
- A `HOLE` for which no value is left becomes `undefined`.
- The values of `later` that are still unused are added at the end.
- `fn` is called with this argument list, and its result is returned.

A template **is used many times** and must stay as it was. A template can also be made from another template.

The base function of the shop returns the list of arguments it got, and the program prints it.
