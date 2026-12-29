## Problem

**Keep finished widgets under names and give out independent copies of any kind.**

```text
Input             Output
7                 slider:0-10:20
button send 40    button:send:40
slider 0 10 5     mail volume
save 1 mail 1
save 1 volume 2
create 1 volume
create 1 mail
names 1
```

The two widgets are saved as they are, 5 having become 20 at once, and each `create` returns a copy of the saved one.

## Understand The Problem

- The palette holds states, not classes: two buttons with other widths are two entries.
- `clone()` is in the interface, so the palette can copy a class it has never heard of.
- The rule about 20 belongs to `Slider`, in one method that the constructor uses too.

> **Note:** A map from names to prototypes is often called a prototype registry.

## Coming Up With The Solution

### Example 1: a clinic's screen for the evening

A button `next` with width 30 is saved as `n`, and then the caller widens its own to 70. `create` gives width 30. This copy is set to 45, and the following `create` gives 30 once more.

**Why this example?** It tries both doors: the caller's object after `save`, and the user's object after `create`.

### Brute force

Store the kind and its numbers and rebuild with an `if` for each kind. Each new widget means opening `Palette`, and a hidden state, like the stamp's counter, is easily forgotten.

### Optimal

Let every widget copy itself and let the palette hold a map from names to widgets. `save` stores `widget.clone()`, `create` returns a clone of the stored one. So the stored object is known to nobody else and cannot change. New kinds need no change in `Palette`, and new entries need no new class at all, which is the difference from a factory.

```text
   Palette ------------------> «interface» Widget
   save, create         0..*   clone(), resize(width), show()
   remove, names                 ^        ^        ^
                                 |        |        |
                              Button   Slider    Stamp
                                                 (the program's)

   caller's widget --clone--> palette --clone--> user's widget
```

## Writing The Solution

Make one `Palette`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for save and create, O(m log m) for names and the extra space is O(m) for m names.

Common mistake: Cloning only in `create`. All looks well until somebody edits the widget that was saved, and the entry in the palette changes with it.

**Clone on the way in and on the way out, and the prototype stays yours alone.**
