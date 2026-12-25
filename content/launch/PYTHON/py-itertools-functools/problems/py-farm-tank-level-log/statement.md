A farm tank holds at most `cap` litres. It starts with `start` litres. Each day one number is noted: a positive number is water pumped in, a negative number is water drawn out. A full tank **spills** the extra water, and an empty tank gives nothing more, so the level always stays from `0` to `cap`.

**Write the function `tank_log(start, cap, changes)`.** Return two lists, each with `n + 1` numbers. The first list is the level at the start and after each day. The second list holds, at each of these moments, the **highest level seen so far**.
