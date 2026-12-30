**Place the firms of a payroll service on database shards: return which kind of shard to rent, and which firms go on each one.** Write `plan(need)`. It returns `{"kind": k, "shards": [[0, 2], [0, 1, 3]]}`, one list of firm numbers for each shard, or `None` when no design holds every need.

`need["firms"]` is the list of sizes in blocks of 100 payslips. Firm 0 is the giant, of any size, even a small one. **Every other firm has 1, 2, 4, 8 or 16 blocks.** `need["kinds"]` is a list of `[blocks, minutes, price]`: the blocks a shard can store, its minutes for one block, and its price. All rented shards are of one kind `k`, counted from 0. The simulator works like this:

- **Pieces.** Firm 0 is on 1 shard or more. On `p` shards it is cut into `p` pieces of `ceil(size / p)` blocks each. Every other firm is on exactly one shard, whole.
- **Pay night.** All shards start at minute 0. Each works on its blocks one after another, the giant's piece first.
- **Merge.** With `p` of 2 or more, the giant's pieces are merged after that, elsewhere, in `p * merge_min` minutes. With `p` = 1 there is no merge.
- **Growth.** In a year each piece of `ceil(size / p)` blocks becomes `grow_giant` percent of that, and every other firm `grow_small` percent. This is not rounded.

A design holds when all four are true:

- `night`: every shard is done with all its blocks in at most `window_min` minutes;
- `giant`: the giant's piece and the merge take at most `giant_by` minutes: `ceil(size / p) * minutes + merge`;
- `room`: on every shard, the blocks after a year are at most `blocks` of the kind;
- `cost`: the number of shards, empty ones too, times `price` is at most `budget`.

There are 1 to 60 shards. Order does not matter. No firm is twice in one list. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names. `need.firms` holds numbers, and `need.kinds` is a list of `Kind`: `kind.blocks()`, `kind.minutes()`, `kind.price()` in Java, the same without `()` in C++.
- Java and C++: return a `Design` with `kind` and `shards`, a `List<List<Integer>>` (`vector<vector<int>>`) of firm numbers. Return `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and each kind is `[blocks, minutes, price]`. Return `{ kind, shards }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
