## Problem

**How do you write one pair class for any two types?**

```text
Input        Output
2 4          (500, chaat)
chaat 500    no
toys 500     (toys, 500)
flip 1       (chaat, open)
same 1 2     (chaat, 500)
mix 2 1
tag 1 open
```

Flipping `(chaat, 500)` gives `(500, chaat)`. The records differ by name, so `same` says no. The last line shows record 1 unchanged.

## Understand The Problem

- `flip` and `tag` only print a new pair; only `set` replaces a record.
- Equal means both values are equal.

> **Note:** the flipped pair has type `Pair<B, A>`, so the compiler checks the order of the types.

## Coming Up With The Solution

### Example 1: a new second value

Start with `(kulfi, 7)`. `flip()` builds `(7, kulfi)` and leaves the first pair alone. `withSecond("cold")` builds `(kulfi, cold)`, now of type `Pair<String, String>`.

**Why this example?** the second type changed, which only a new object with a new type argument can do.

### Brute force

Write one class for name with count, another for count with name and a third for name with word. The fields and methods are the same, only the types differ.

### Optimal

Give the class two type parameters, `A` and `B`, and keep two `final` fields. `flip` swaps them in a new `Pair<B, A>`. `withSecond` declares its own `<C>`, because the new second value may have any type. `equals` checks `instanceof Pair<?, ?>`, since the type arguments are not known at run time, and compares both fields with `equals`.

## Writing The Solution

Make one `Pair`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: comparing with `==`, which looks right for small counts and fails for 500 or for names read from input.

**Two blanks in the class, and a new object for every change.**
