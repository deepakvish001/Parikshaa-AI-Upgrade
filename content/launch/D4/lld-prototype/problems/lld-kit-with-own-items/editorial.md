## Problem

**Clone a kit so that the two kits share neither the list nor the items in it.**

```text
Input              Output
7                  yes
kit home           yes
add home tape 3    home tape:3 gauze:2
add home gauze 2   yes
items home         bus tape:2 gauze:2
clone home bus
use bus tape 1
items bus
```

`bus` begins with its own 3 tapes and 2 gauzes. Using one leaves 2 tapes in `bus`.

## Understand The Problem

- `find` hands out the kit's real `Item`, so a `use` from outside changes the kit. That is wanted.
- The same open door makes a half clone dangerous: a shared `Item` changes in two kits at once.
- `items()` gives a list to somebody else, and nobody can say what they will do with it.

> **Note:** Copying the outside only is a shallow copy; copying everything that can change is a deep copy.

## Coming Up With The Solution

### Example 1: a school picnic with two buses

Kit `one` has 4 masks and is cloned to `two`. Bus two uses 3 masks and gets a balm. `one` still lists 4 masks and no balm; `two` lists 1 mask and 1 balm. Then `one` loses its masks, and `two` keeps its 1.

**Why this example?** It changes the list and an item, on both sides, so each kind of sharing would show.

### Brute force

Copy the fields as they are. The field with the list holds only an arrow to it, so both kits point to one list. The code is short and wrong at the first `add`.

### Optimal

`clone` stands in `Kit`, because only the kit knows its list. It makes a new kit, walks over the old items and makes a new `Item` for each. The rule for every field is the same: a value that can never change, like a name, may be shared; an object that can change must be copied. `items()` follows this rule too and returns a new list.

```text
        Kit ◆----------------> Item (given)
        name             0..*  name, count
        add, find, remove      use(n)
        items() : a new list
        clone(name)

   kit a --> list A --> [tape:3] [gauze:2]
   kit b --> list B --> [tape:3] [gauze:2]    after a.clone("b")
```

## Writing The Solution

Make one `Kit`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a clone or a list of k items and the extra space is O(k).

Common mistake: Stopping after the list. `add` and `remove` then behave well in every test you think of first, and `use` still takes the piece from both kits.

**Copy down to the last object that can change.**
