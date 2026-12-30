**A railway zone stores a scan each time a parcel is loaded or unloaded: find a design that is cheap enough and holds all four needs, where each saving hurts another.** Write `plan(need)`. It returns a design, or `None` when no design holds every need.

A design has four whole numbers:

- `machines` (1 to 100): they share `scans` scans a second equally;
- `disks` (1 to 12): the disks in **each** machine, `disk_gb` GB each;
- `batch` (1 to 200): each machine collects this many scans in memory, then writes them to disk together;
- `zip`: a place in the list `zips`, from 0. Its row `[left, us]` means: after zip a scan has `left` percent of its size, and that takes `us` more microseconds of work a scan.

**How a machine works**

1. A batch fills. Its first scan waits for the other `batch - 1` scans. They come at `scans / machines` a second. With a `batch` of 1 nobody waits.
2. The machine works on the full batch: `work = batch * (scan_us + us) + batch_us` microseconds.
3. `busy` is the batches a second of this machine, `scans / (machines * batch)`, times `work` in seconds. The full batch is on disk after `work / (1 - busy)`. At `busy` 1 or more the machine cannot keep up and `fresh` fails.

1 second is 1000 ms or 1,000,000 microseconds. Nothing is rounded.

**The four needs**

- `fresh`: the wait of step 1 plus the time of step 3 is at most `limit_ms`;
- `power_cut`: when the power goes, each machine loses at most the `batch - 1` scans in its memory. In all, `machines * (batch - 1)` is at most `lose`;
- `room`: `total_gb` is the size of all scans before zip. The disks of all machines together hold at least `left` percent of it;
- `cost`: `machines * (machine_price + disks * disk_price)` is at most `budget`.

**Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.scan_us`. `zips` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ machines, disks, batch, zip }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
