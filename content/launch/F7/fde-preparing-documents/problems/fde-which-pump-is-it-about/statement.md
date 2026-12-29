Give every paragraph of a manual the list of headings it stands under.

A pump maker's chat told a mechanic "Fill to the red line." That was about the gear oil of the TR-40. He meant the cooling water of a TR-20. Only the headings above the sentence make this clear.

**Write `with_path(name, lines)`.** `name` is the name of the manual. `lines` is the manual from top to bottom, each line a list `[level, text]`:

- `level` 1, 2, 3 … means a **heading**; 1 is the biggest;
- `level` 0 means a **paragraph**.

A new heading **closes every open heading with the same or a bigger level number**, and is then open itself. Levels can jump: under a heading of level 1 may come one of level 3. Then the path simply has none of level 2.

**Return a list with one dict for each paragraph, in order:** `path` and `text`. `path` is a list: first `name`, then the open headings, from the biggest to the smallest.
