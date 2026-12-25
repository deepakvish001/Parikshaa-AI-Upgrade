## Problem

**Which three lists can be made from one array, and how do they behave?**

```text
Input       Output
2 4         refused
amit ravi   refused
Y om        ok
N 1 om      amit ravi
D 1 om      amit ravi
S           amit ravi
            om ravi
```

The notice refuses both the new name and the new value. The draft is a normal list, so bed 1 becomes `om` there and nowhere else.

## Understand The Problem

- The three lists are made once, before any operation.
- `W` changes the array only; what each list shows afterwards is the point.
- `refused` means `UnsupportedOperationException`.

> **Note:** "cannot be changed by me" is not the same as "never changes".

## Coming Up With The Solution

### Example 1: a write after the lists exist

The array is `a b`. After `W 1 z` the array is `z b`. The board is a view, so it shows `z b`. The notice made by `List.of` copied the names, so it still shows `a b`. The draft also copied them and shows `a b`. Now `B 2 y` on the board turns the array into `z y`.

**Why this example?** one write tells a view from a copy.

### Brute force

You could keep your own arrays and copy names by hand after every write, but the lists are given to you only once, so no later copying can happen. The list itself must behave correctly.

### Optimal

`Arrays.asList(beds)` wraps the array: `get` and `set` go straight to it, and `add` throws. `List.of(beds)` copies the elements into an immutable list, so both `set` and `add` throw and later writes are not seen. `new ArrayList<>(Arrays.asList(beds))` copies the names into an ordinary list that can grow.

## Writing The Solution

Read the input, call `window`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: using `Collections.unmodifiableList` for the notice; it blocks your changes but still shows the array's changes.

**View, frozen copy and free copy are three different lists.**
