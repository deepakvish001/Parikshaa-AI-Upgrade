## Problem

**Give a class a friendly text form and an exact text form.**

```text
Input               Output
1 2                 water bottle x2 (room 14)
water bottle|14|2   LostItem('water bottle', 14, 2)
S 1                 [LostItem('water bottle', 14, 2)]
R 1
```

The first line is `str` of the bottle and the second its `repr`. The last line prints the box, and a list always shows the `repr` of what it holds.

## Understand The Problem

- `str` is for people, `repr` shows how the object could be made again.
- The whole box is printed by Python itself; you only decide how one item looks.
- The count can change, so both forms must read it at the moment of printing.

> **Note:** the quotes around a label depend on what is inside it.

## Coming Up With The Solution

### Example 1: a cap with an apostrophe

Make `LostItem("meena's tiffin", 8, 1)`. Its friendly line is `meena's tiffin x1 (room 8)`. Its exact line needs quotes around the label. Single quotes would end at the apostrophe, so `repr` of the string chooses double quotes. After `count` goes up by 3, both lines show 4.

**Why this example?** it has the two traps: the quotes and the changing count.

### Brute force

Two ordinary functions could format the items, but then `print(item)` and `print(box)` would not know about them and would show only the type and an address.

### Optimal

Python looks for special methods by name. `__str__` returns the text that `print` shows for the object. `__repr__` returns the exact text, used by `repr` and by lists for their items. Both return a string and print nothing. Build them with f-strings from `self`, and write `{self.label!r}` so that Python picks the quotes.

## Writing The Solution

Make one `LostItem`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(n).

Common mistake: typing the quotes yourself as `'{self.label}'`; a label with an apostrophe then comes out broken.

**`__str__` speaks to the reader, `__repr__` to the programmer.**
