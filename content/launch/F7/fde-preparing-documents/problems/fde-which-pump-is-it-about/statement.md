A pump maker's chat found the sentence "Fill to the red line." and told a mechanic to do it. The sentence was about the gear oil of the TR-40. He had a TR-20 and meant its cooling water. In the printed manual the headings above the sentence make this clear. The chat had only the sentence.

So every paragraph must carry the headings it stands under.

**Write `with_path(name, lines)`.** `name` is the name of the manual. `lines` is the manual from top to bottom, each line a list `[level, text]`:

- `level` 1, 2, 3 … means a **heading**; 1 is the biggest;
- `level` 0 means a **paragraph**.

Return a list with one entry for each paragraph, in order: a dict with `path` and `text`. `path` is a list: first `name`, then the headings that are open at this place, from the biggest to the smallest.

A new heading **closes every open heading with the same level or a bigger level number**, and is then open itself. People who write manuals jump: a heading of level 3 may come directly under one of level 1. Then the path simply has no heading of level 2.
