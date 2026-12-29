Compare two versions of a complaint sorter on the same test complaints, and list the kinds of complaint that got worse.

At a food delivery, version 2 gets more complaints right in all. Biju, who looks after spilt food, says his queue was better before. Both can be true.

**Write `who_lost(rows)`.** Each row is one test complaint:

`{"kind": "spilt", "old_ok": true, "new_ok": false}`

- `kind`: what the complaint really is.
- `old_ok`, `new_ok`: whether each version sorted it right.

**Return a dict** with:

- `of`: the number of all complaints;
- `old`, `new`: how many of them each version got right;
- `overall`: `"better"` if `new` is larger than `old`, `"worse"` if smaller, else `"same"`;
- `worse_kinds`: `[kind, lost, of]` for every kind in which the new version has **fewer** right answers than the old one. `lost` is how many fewer; `of` is the number of complaints of that kind.

Sort `worse_kinds` by the **share** lost, `lost / of`, largest first; equal shares in alphabetical order of the kind.
