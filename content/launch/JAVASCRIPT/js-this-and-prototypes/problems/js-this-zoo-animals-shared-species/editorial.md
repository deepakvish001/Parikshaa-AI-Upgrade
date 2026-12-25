## Problem

**Which function gives an animal its own name and food count while everything else stays with its species?**

```text
Input       Output
4           animal 1
1 1 sheru   sheru ate 7
2 1         new sound
4 1 grr     sheru grr 2
3 1
```

Sheru is adopted from the lion and eats 7. The lion then learns `grr`; sheru has no sound of its own, so he says it too, with 2 own properties.

## Understand The Problem

- The species change after adoptions, so their values cannot be copied.
- The count of own properties shows whether anything extra was copied.

> **Note:** reading goes up the prototype link, writing does not.

## Coming Up With The Solution

### Example 1: a cub two links away from the lion

Adopt `golu` as species 4. Golu owns `name` and `eaten`. Feeding him runs `this.meal`: golu has none, the cub object has 3, so `eaten` becomes 3. Speaking needs `sound`: not on golu, not on the cub, found on the lion as `roar`. Give golu a meal of 9 and he owns three properties; the cub still says 3.

**Why this example?** each missing property was found one or two links higher.

### Brute force

Copy all fields of the species into every animal. A new sound then needs a walk over every animal of that species and of the species built on it, and it must not overwrite values an animal set for itself.

### Optimal

`Object.create(species)` returns an empty object linked to `species`. Set `name` and `eaten` on it and return it. A read that fails on the animal goes to the species, and from the cub on to the lion. `this` in `feed` is still the animal, so `this.eaten` belongs to it. Assigning `meal` to one animal hides the shared value for that animal only.

## Writing The Solution

Read the input, call `adopt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: spreading the species into the new object, which looks right until a sound changes.

**Share through the prototype, keep on the object only what is its own.**
