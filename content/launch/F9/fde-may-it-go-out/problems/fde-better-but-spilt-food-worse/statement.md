Head office of a food delivery in Kochi is happy: version 2 of the complaint sorter gets more complaints right than the old one. Biju, who looks after spilt food, is not: "My queue was better before." Both can be true. You have the same test complaints sorted by both versions, and you want to show Biju's side too.

**Write `who_lost(rows)`.** Each row is one test complaint:

`{"kind": "spilt", "old_ok": true, "new_ok": false}`

`kind` is what the complaint really is. `old_ok` and `new_ok` say whether each version sorted it right. Return a dict with:

- `of`, `old`, `new`: how many complaints there are, and how many of them each version got right, over all kinds;
- `overall`: `"better"` if `new` is larger than `old`, `"worse"` if smaller, else `"same"`;
- `worse_kinds`: every kind in which the new version has **fewer** right answers than the old one, as `[kind, lost, of]`. `lost` is the right answers of the old version in that kind minus those of the new one; `of` is the number of complaints of that kind.

Put first the kind that lost the largest **share** of its complaints, that is `lost / of`. Kinds with an equal share stand in alphabetical order.
