## Problem

**Write the order of the steps once and let each drink fill in its own two.**

```text
Input      Output
3          boil-2 leaves-4 pour-2 milk-2
tea 2      boil-1 powder-1 pour-1 sugar-3
coffee 1   -
tea 0
```

Tea and coffee both boil first and pour third. The second and fourth words come from the kind. Nothing is prepared for 0 cups.

## Understand The Problem

- `prepare` belongs to `Drink`. No kind writes it again.
- `brew` and `finish` have no answer in `Drink`; it only says that they must exist.
- The rule for 0 cups is also written once, so it holds for the program's `Sharbat` too.

> **Note:** This is the template method: the base class calls down into its kinds.

## Coming Up With The Solution

### Example 1: a stall that adds lemon water

A `LemonWater` answers `squeeze-1` and `salt-1`. For 1 cup the base class says `boil-1`, asks for the brew, says `pour-1` and asks for the finish. The list is `boil-1 squeeze-1 pour-1 salt-1`.

**Why this example?** A new drink needed two short methods and nothing in `Drink` changed.

### Brute force

Give each drink a whole `prepare` of its own. It works today. When the stall adds a step for washing the glass, every class must be opened, and one of them is forgotten.

### Optimal

The part that stays the same sits in the base class, and the part that differs sits in the kinds. In Java `prepare` is `final` and in C++ it is not `virtual`, so nobody can change the order by accident. A new list is made in each call, so the caller may do with it what it likes.

```text
            Drink  «abstract»
            prepare(cups)      the fixed order
            brew(cups)         open
            finish(cups)       open
           ^      ^       ^
           |      |       |
         Tea   Coffee   Sharbat (the program's)
```

## Writing The Solution

Make one `Drink`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a drink and the extra space is O(1).

Common mistake: Asking inside `prepare` which kind this is. It is right for `Tea` and `Coffee`, and the first drink from outside loses its own steps.

**Write the order once in the base class, and leave open only what really differs.**
