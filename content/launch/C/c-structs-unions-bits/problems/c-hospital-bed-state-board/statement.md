A hospital ward has `n` beds. Each bed is `FREE`, `TAKEN`, `CLEANING` or `CLOSED`. All beds start as `FREE`. Then events arrive, each for one bed:

- `a` admit: `FREE` becomes `TAKEN`
- `d` discharge: `TAKEN` becomes `CLEANING`
- `c` cleaned: `CLEANING` becomes `FREE`
- `r` repair: `FREE` or `CLEANING` becomes `CLOSED`
- `o` open: `CLOSED` becomes `CLEANING`

An event that does not fit the state of the bed is refused and changes nothing.

**Write the enum `BedState` and two functions.** The enum lists `FREE`, `TAKEN`, `CLEANING`, `CLOSED` in this order and ends with `STATE_COUNT`, the number of states. `int applyEvent(BedState *bed, char event)` changes the bed and returns `1`, or returns `0` if the event is refused. `const char *stateName(BedState s)` returns the name in capital letters. The starter has the enum in a wrong order.

The rest of the program is written for you.
