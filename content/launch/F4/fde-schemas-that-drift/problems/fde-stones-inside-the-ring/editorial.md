## Problem

**Turn nested records into one main table and one child table for each list, with keys that join them.**

```text
Input
1
{"name": "rings", "records": [{"id": "R-1", "box": {"length": 5}, "stones": [{"kind": "ruby"}, {"kind": "opal"}]}, {"id": "R-2", "stones": [{"kind": "pearl"}]}]}

Output
{"rings": [{"_id": "R-1", "_parent": null, "box.length": 5, "id": "R-1"}, {"_id": "R-2", "_parent": null, "box.length": null, "id": "R-2"}], "rings.stones": [{"_id": "R-1/1", "_parent": "R-1", "kind": "ruby"}, {"_id": "R-1/2", "_parent": "R-1", "kind": "opal"}, {"_id": "R-2/1", "_parent": "R-2", "kind": "pearl"}]}
```

The two rings stay two rows, and the stones move to a table of their own. `R-1/2` is the second stone of `R-1`, and its `_parent` leads back to the ring. The box is no list, so its length is a column of the ring.

## Understand The Problem

- An object is only a group of columns; a list is a table of its own.
- `_parent` always names the row directly above, not the ring at the top.
- The shape is a property of the place, not of one record.

> **Note:** In real work the list of table places is saved with the mapping. Then a day on which every ring has one stone does not make the table disappear.

## Coming Up With The Solution

### Example 1: a nath with one pearl and a nath with two

`N-1` has `pearls` as an object, `N-2` as a list of two. The first walk notes `naths.pearls` as a list place. The second writes `N-1`, then `N-1/1`, then `N-2`, `N-2/1` and `N-2/2`. The two tables have two and three rows.

**Why this example?** The deciding record comes second, which is how it reaches you in real life.

### Brute force

Lay all records down as a table and take one column at a time. If a cell holds a list, cut the column out as a new table; if one holds an object, split it into columns. Every step looks at the whole table again.

### Optimal

Walk once through everything and note each place that ever holds a list. Walk again: plain values go in the row, objects are filled into the same row with a longer name, and list places open a new row for each item, with the keys. At the end give every row of a table the same columns.

## Writing The Solution

Read the input, call `to_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(values + rows · columns) per case and the extra space is O(rows · columns).

Common mistake: Deciding while writing. The first rings look flat, their stones become columns, and from the tenth ring on there is a second place for the same thing.

**Learn the shape from the whole batch first, and only then write rows.**
