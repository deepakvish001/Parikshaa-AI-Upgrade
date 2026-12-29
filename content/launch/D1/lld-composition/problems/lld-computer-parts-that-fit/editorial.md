## Problem

**Build a computer from parts, with the right refusal for each part and a true sum of power.**

```text
Input                 Output
8                     socket
pc home am5 2 200     ok
cpu home ryz 90 lga   ok
cpu home zen 90 am5   ok
ram home m1 10        power
fan home f1 5         105
ram home m2 120       zen m1 f1
need home
names home
```

The first processor has the wrong socket. Three parts go in and need 105. The second memory fits its slot, but not the supply of 200.

## Understand The Problem

- There are two kinds of rules. "Is there a slot for me" belongs to the part, "is there power for all" belongs to the computer.
- `refusal` gets the computer, so a part can ask it `countOf` and `slots()`.
- A fan changes its watts after it went in. Any sum kept from before is then old.

> **Note:** The value of the whole is always worked out from the parts.

## Coming Up With The Solution

### Example 1: a small shop computer

The supply is 80. A processor of 50 goes in, then a fan of 10, and the need is 60. The fan speeds up to 25 and the need is 75. Memory of 10 is refused with `power`.

**Why this example?** The fan was changed outside, and the computer still has the right answer.

### Brute force

Put every rule into `add`, one `if` for each kind. You know two kinds, so it seems complete. The program's `Fan` has no `if` there and goes into a computer with no processor.

### Optimal

`add` has three steps: the name, `part.refusal(this)`, the power. `Processor` and `Memory` hold their rules in their own class. `powerNeed()` walks over the parts each time and is used by `add` too, so there is one truth about the sum.

```text
   Computer <*>------------------> «interface» Part
   add, remove          0..*       name, kind, watts
   countOf, powerNeed              refusal(computer)
   socket, slots, names              ^     ^     ^
                                     |     |     |
                             Processor  Memory  Fan
                                          (the program's)

   refusal asks the computer: socket(), slots(), countOf(kind)
```

## Writing The Solution

Make one `Computer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for a command and the extra space is O(p).

Common mistake: Keeping a running total in a field, plus on `add` and minus on `remove`. It is fast and wrong as soon as a part changes by itself.

**Let each part answer for itself and let the whole add up.**
