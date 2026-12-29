## Problem

**Store the wishes of a guest in any order and fill the gaps with defaults when the thali is made.**

```text
Input           Output
5               paneer rotis 2 rice jeera spice 2 curd no extras papad price 126
new a paneer    aloo rotis 4 rice none spice 2 curd no extras - price 92
rice a jeera
extra a papad
serve a
serve b
```

Table `a` has rice, so the two rotis are a default that looks at the rice. Table `b` gives the plain thali with 4 rotis for 92.

## Understand The Problem

- Two fields need a third state, "not said", next to all their real values.
- The default for rotis looks at the rice, and the default for curd looks at the spice. Both may still change after the first `build()`.
- `Thali` gets six known values and has no rule about defaults.

> **Note:** The builder also gives names to values that would be unreadable in the constructor.

## Coming Up With The Solution

### Example 1: a guest who changes his mind

The order is chole with spice 4. The first `build()` gives curd, because nothing was said and 4 is enough. The guest then takes spice 1. The second `build()` gives no curd. Had he said yes to curd, it would have stayed.

**Why this example?** Only a default that is worked out new in each build gets the second thali right.

### Brute force

Write constructors for the common sets of wishes. Five optional parts can be said or left out in 32 ways, and a call with six bare values hides which number is the spice.

### Optimal

Store only what was said. In `build()` take a local variable for rotis and one for curd, and fill each only when its field is still "not said". All rules about defaults stand together in one method, and the fields stay true to the guest.

```text
  ThaliBuilder(sabzi)                     Thali
  said: rotis?  rice   spice              six values, all known
        curd?   extras[]                  show()
      |                                     ^
      |   build()                           |
      +--> not said? take the default ------+

  the mark ? means: may be "not said"
```

## Writing The Solution

Make one `ThaliBuilder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) for a thali and the extra space is O(e).

Common mistake: Using `or`, or a test for zero or false, to find out what was not said. The guest who wants no rotis then gets 4.

**Keep what was said apart from what you assumed.**
