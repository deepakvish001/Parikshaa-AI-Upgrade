## Problem

**How can add-ons be mixed freely without one class for every combination?**

```text
Input         Output
6             30
new cart FT   cart fuel=30 sold=0
new bus -     plain
fuel 1 30     none
show 1
has 2
fuel 2 5
```

`cart` is `Ticketed(Fuelled(Vehicle))`, so fuel is written before sold. `bus` is a plain `Vehicle`.

## Understand The Problem

- The letters are applied left to right, so the last letter is the outermost class.
- A vehicle must not get a method it did not ask for.

> **Note:** the program builds one class for each letter string and makes many vehicles from it.

## Coming Up With The Solution

### Example 1: two layers

For `TD` the chain is `Vehicle`, then ticket layer, then delay layer. `describe` of the delay layer asks the ticket layer, which asks `Vehicle`. The text grows from the inside out: name, sold, late.

**Why this example?** the order of the text comes from the chain, not from the mixins.

### Brute force

Write a separate class for every choice and order of the three add-ons. That is sixteen classes with copied code, and a fourth add-on would need many more.

### Optimal

A mixin is a function returning `class extends Base`. Its number is a class field, so every object has its own. `describe` returns `super.describe()` plus its part, and `reset` calls `super.reset()` before clearing its own number. Each new method lives only on the prototype of the new class.

## Writing The Solution

Make one `Fuelled`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping the number in a variable outside the class, which all objects of that class share.

**A mixin adds one layer, and `super` keeps the lower layers alive.**
