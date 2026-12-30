**Design the store for a bus depot's camera recordings: return which disk type to buy, how many disks, and how many copies of each recording to keep.** Write `plan(need)`. It returns `{"type": i, "disks": d, "copies": c}`, or `None` when no design holds every need.

`need` is a dict. `cameras` cameras each record `gb_day` GB a day, and everything is kept for `years` years of 365 days. `types` lists the disk types as `[tb, price, fail_percent]`: the space of a disk, its price in rupees, and how many percent of such disks fail in a year. `type` is a place in this list, from 0. 1 TB is 1000 GB. All disks are of the one type, and `disks` counts them for all copies together. The simulator works like this, with no rounding:

- **Space.** `data = cameras * gb_day * 365 * years` GB. The copies need `data * copies` GB.
- **Rebuild.** When a disk fails, a new one is filled from the other copies, `rebuild_gb` GB an hour. So `hours = tb * 1000 / rebuild_gb`.
- **Loss.** With `p = fail_percent / 100`, the chance a year to lose a recording is `loss = copies * p * (p * hours / 8760) ** (copies - 1)`: one disk fails, and each other copy fails too before the rebuild is over. With 1 copy it is `p`.

A design holds when all five are true:

- `space`: the copies fill at most 80% of the space of all disks;
- `apart`: `disks` is at least `copies`, so that each copy of a recording is on a disk of its own;
- `loss`: `loss` is at most `1 / loss_one_in`;
- `rack`: `disks` is at most `slots`, the places in the rack;
- `cost`: `disks * price` is at most `budget`.

Ranges: `type` is a place in the list, `disks` 1 to 1000, `copies` 1 to 4, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.gb_day`. `types` is a list of `DiskType` with `tb`, `price` and `fail_percent`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and `types` has rows `[tb, price, fail_percent]`. Return `{ type, disks, copies }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
