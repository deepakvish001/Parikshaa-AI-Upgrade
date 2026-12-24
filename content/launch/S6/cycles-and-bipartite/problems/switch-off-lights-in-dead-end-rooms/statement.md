A school has `n` rooms and `m` corridors, each joining two rooms. After school every light is on, and `k` of the rooms are offices whose lights must **never** be switched off.

The peon switches off the light of a room that is not an office when **at most one** corridor joins it to a room that is still lit. He keeps doing this until there is no such room.

**Count the rooms that stay lit, and the corridors whose two rooms both stay lit.**

Write the function `stillLit(n, corridors, offices)` (in Python and C: `still_lit`) that returns these two numbers.
