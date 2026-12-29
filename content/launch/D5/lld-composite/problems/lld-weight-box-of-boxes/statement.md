**Write the classes `Item` and `Box`**, so that a box can tell its weight whatever is packed in it: things, other boxes, or something you have never seen.

The interface `Packable` is given. It has one method, `weight()`: how many grams it weighs now.

- `Item(grams)`: one thing. Its weight is always `grams`.
- `Box(grams)`: an empty box that weighs `grams` itself. It is a `Packable` too, and has two methods:
  - `put(thing)` packs any `Packable` into this box. It returns nothing.
  - `weight()` returns the weight of the box itself and of everything in it, at any depth.

A box may get more things after it was put into another box. **`weight()` always tells the weight at the moment it is called.** An empty box weighs only its own `grams`.

The program never puts a thing into two boxes, and never puts a box into itself or into a box that is inside it.

The program has a `Packable` of its own, `Bottle`. Its weight grows when water is poured in, also when the bottle is already packed. So a `Box` must not ask which class a thing is.
