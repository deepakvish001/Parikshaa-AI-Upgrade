A library desk has two functions, `issue(member, book)` and `renew(member, book, days=7)`. Typing mistakes at the desk must never reach them.

**Write the decorator `positive_only(fn)`.** The function it returns accepts a call only if **every argument that was passed**, by position or by name, is a whole number (`int`) greater than `0`. `True` and `False` are not accepted, and neither is a decimal such as `3.0` or a word.

For a good call, call `fn` with the same arguments and return what it returns. For a bad call, raise `ValueError`; `fn` must **not** run at all.

The program around your decorator is written for you. It decorates both functions, makes the calls, and prints `rejected` for every `ValueError`. At the end it prints how many times the real functions ran and how many books are out.
