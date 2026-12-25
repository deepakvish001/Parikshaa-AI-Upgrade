Tokens reach a mess counter one by one. Some stations change the number on a token, some let only certain tokens through, and some close the line after a few tokens. A token must not leave the box before somebody needs it.

**Write three generator functions.** `source` is any iterable.

- `lazyMap(source, f)` yields `f(x)` for each `x` of the source.
- `lazyFilter(source, keep)` yields each `x` for which `keep(x)` is true.
- `lazyTake(source, k)` yields the first `k` values of the source, or all of them if there are fewer. It never asks the source for a value it will not yield; with `k = 0` it asks for nothing.

The driver chains them in the order of the stations and reads the end of the line with `for...of`, stopping after `w` values. It counts the tokens pulled out of the box. None of the three may read ahead.
