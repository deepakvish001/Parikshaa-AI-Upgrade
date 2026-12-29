**Write the function `post(kind, word, log)`**, which makes `log(word)` run at the moment its `kind` asks for:

- `now`: at once, while the notices are still being handed in.
- `soon`: after all notices are handed in, but before any `later` one.
- `later`: last, when a timer fires.

It is called once for every notice of the bus desk, and returns nothing.

The program around it is written for you. It hands in the school office's notices itself, with the same three kinds, between your calls. After the last notice it writes `bell` at once. Two notices of the same kind are written in the order in which they were handed in, **whoever sent them**.
