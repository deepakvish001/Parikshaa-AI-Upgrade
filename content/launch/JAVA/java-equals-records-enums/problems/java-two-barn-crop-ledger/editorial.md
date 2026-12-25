## Problem

**How do you keep the stock of each barn so that reports always follow the enum's order?**

```text
Input            Output
6                OK
add 1 MAIZE 5    WHEAT=0 MAIZE=5
add 1 WHEAT 2    NO
take 1 WHEAT 2   EMPTY
list 1
take 1 RICE 1
list 2
```

WHEAT is taken down to zero but was never cleared, so it is still printed, and it is printed before MAIZE. RICE was never added to barn 1, so that take is refused. Barn 2 received nothing.

## Understand The Problem

- "Not listed" and "listed with 0 kg" are different states.
- The order in the report comes from the enum declaration, never from the order of the commands.
- Stock can pass the range of `int`, so it is a `long`.

> **Note:** each barn has its own map; a `static` map would mix the two barns.

## Coming Up With The Solution

### Example 1: an emptied crop moves house

Barn 1 adds 7 kg of BAJRA and 2 kg of RICE, so its report is `RICE=2 BAJRA=7`. Taking 2 kg of RICE succeeds and leaves `RICE=0 BAJRA=7`. Pouring into barn 2, which holds `GRAM=1`, gives `RICE=0 BAJRA=7 GRAM=1`, and barn 1 reports `EMPTY`.

**Why this example?** it shows the declaration order, the zero entry that travels, and the empty source.

### Brute force

Keep a ledger of every change and add it up whenever someone asks. The answers are right, but with 60000 commands each question walks up to 60000 entries, which is billions of steps and far too slow.

### Optimal

An `EnumMap<Crop, Long>` stores only the crops that are present and iterates them in declaration order, so the report needs no sorting. `merge(c, x, Long::sum)` adds to a crop or creates it. `take` checks `get` for `null` or too little before changing anything. `pourInto` calls `other.add` for every entry and then clears itself. Every command touches at most six crops, whatever the length of the history.

## Writing The Solution

Make one `Barn`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 6) and the extra space is O(6).

Common mistake: removing a crop as soon as its stock is zero, or using a `TreeMap` of names, which sorts BAJRA before WHEAT.

**Enum keys ask for an `EnumMap`, and its order is the order you declared.**
