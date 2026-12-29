**Count the rooms that stay lit, and the corridors whose two rooms both stay lit.**

- There are `n` rooms and `m` corridors, each joining two rooms. At first every light is on.
- `k` rooms are offices whose lights must **never** be switched off.
- The light of a room that is not an office is switched off when **at most one** corridor joins it to a room that is still lit.
- This goes on until there is no such room.

Write `stillLit(n, corridors, offices)` (in Python and C: `still_lit`) that returns these two numbers.
