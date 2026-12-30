**Design the staff of an exam centre that turns answer sheets into marks files: return how many people scan, how many read and how many upload, and how many change their place at noon.** Write `plan(need)`. It returns `{"scan": a, "read": b, "upload": c, "move": m}`, or `None` when no design holds every need.

`need` is a dict. `sheets[t]` sheets arrive in slot `t`, from slot `0`. `rates[t]` is `[scan, read, upload]`: how many sheets one person of each stage can do in slot `t`. There are three piles, empty at first: paper, scanned, read.

From slot `noon` on, `m` of the readers work at upload instead. When `m` is negative, `-m` uploaders read instead. So these slots have `b - m` readers and `c + m` uploaders; `a` stays. A count below 0 works as 0.

In each slot these steps happen in this order:

1. **Arrive.** The new sheets go on the paper pile.
2. **Upload.** The uploaders take sheets off the read pile, and these are finished.
3. **Read.** The readers move sheets from the scanned pile to the read pile.
4. **Scan.** The scanners move sheets from the paper pile to the scanned pile.
5. **Count.** The disk now holds the scanned pile plus the read pile.

A stage moves its people times their rate in this slot, or its whole pile when that is smaller. So a sheet passes at most one stage in a slot.

A design holds when all four are true:

- `staff`: `b - m` and `c + m` are both at least 1;
- `disk`: no count finds more than `room` sheets on the disk (paper takes no room);
- `evening`: after the last slot all three piles are empty;
- `cost`: `a * prices[0] + b * prices[1] + c * prices[2] + |m| * move_price` is at most `budget`.

Ranges: `scan`, `read`, `upload` 1 to 15, `move` -14 to 14, whole numbers. **Any design that holds is right.** The program has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.move_price`. `rates` has rows of three numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ scan, read, upload, move }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
