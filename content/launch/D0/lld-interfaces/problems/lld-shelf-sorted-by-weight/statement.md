**Write the classes `Parcel`, `Sack`, `Crate` and `Shelf`**, so that a courier shop can list things of any class by weight.

The interface `Weighed` is given. `name()` returns the name of the thing, and `grams()` returns its weight **at this moment**.

- `Parcel(name, grams)`: weighs `grams`.
- `Sack(name, kilos)`: weighs `kilos` times 1000 grams.
- `Crate(name, bottles, each)`: weighs `bottles` times `each`, and 500 grams more for the crate.

`Shelf()` starts empty and has three methods:

- `add(item)`: puts a thing on the shelf.
- `names()`: returns the names of all things, **lightest first**. When two weigh the same, the one that was added first stands first.
- `heaviest()`: returns the name of the heaviest thing. When several are equally heavy, it is the one that was added first. An empty shelf gives the empty text `""`.

The program around your classes has a fourth class, `Bucket`. Water can be poured into a bucket **while it stands on the shelf**, so its weight changes. Your shelf must be right after that too, and "added first" always means the order of the `add` calls.
