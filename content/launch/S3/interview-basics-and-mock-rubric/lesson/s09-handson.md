**Task: the largest jump.** A sensor gives n readings in time order. Print the largest jump between 2 neighbouring readings; a fall counts as much as a rise.

It looks easy, and that is the trap. Run the clarify checklist on the task text first: what if n = 1? Can readings be negative? Does a jump fit in a 32-bit `int`? The hidden tests check exactly these. The starter's `largestJump` returns 0 for now. C++ and Java share the same tests.
