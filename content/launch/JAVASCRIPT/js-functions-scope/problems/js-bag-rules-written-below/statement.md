In the sorting room every letter goes into a bag by its PIN text.

**Write the function `bagFor(pin)`.** `pin` is a string. A good PIN has exactly six digits and does not start with `0`. A bad PIN goes to `RETURN`. A good PIN goes by its first digit: `1` or `2` to `NORTH`, `3` or `4` to `WEST`, `5` or `6` to `SOUTH`, `7` or `8` to `EAST`, `9` to `ARMY`.

There is one catch. The program around your code calls `main()` **on its very first line**, and `main` calls `bagFor` while the program is still above the place where you write it. Your function, and everything it needs, must already work at that moment. You cannot change the other lines.
