A school prints its morning log. Notices come one after another, some from the school office and some from the bus desk. Each notice is a word and a kind:

- `now`: it is written at once, while the notices are still being handed in.
- `soon`: it is written after all notices are handed in, but before any `later` one.
- `later`: it is written last, when a timer fires.

**Write the function `post(kind, word, log)`.** It is called once for every notice of the bus desk, and it must see to it that `log(word)` runs at the right moment. It returns nothing.

The program around it is written for you. It hands in the office notices itself, with the same three kinds, between your calls. After the last notice it writes `bell` at once. Two notices of the same kind are written in the order in which they were handed in, **whoever sent them**.
