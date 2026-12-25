## Problem

**How do you build a changed and filtered copy of an object?**

```text
Input     Output
3 5 30    poha 25
poha 20   chai 15
dosa 30   old 60
chai 10
```

The raised prices are 25 for poha, 35 for dosa and 15 for chai. The cap is 30, so dosa goes. The old menu is untouched, so its total is 20 plus 30 plus 10.

## Understand The Problem

- The cap is tested on the new price, and a price equal to the cap stays.
- The last line proves that the old menu was not changed.

> **Note:** assigning into `menu[name]` changes the caller's object, because the function receives the object itself and not a copy.

## Coming Up With The Solution

### Example 1: a menu of two snacks

Take `{ samosa: 12, lassi: 30 }` with a rise of 3 and a cap of 20. `Object.entries` gives `["samosa", 12]` and `["lassi", 30]`. Mapping gives `["samosa", 15]` and `["lassi", 33]`. Filtering keeps only the samosa, and `Object.fromEntries` gives `{ samosa: 15 }`. The original object still says 12 and 30.

**Why this example?** one dish stays and one goes, and you can check that the old prices survive.

### Brute force

Start with an empty object and loop over the keys of the menu. For each, compute the new price and copy it if it fits. It costs O(n) and is correct; it is just more lines, with more places to slip.

### Optimal

An object has no `map` or `filter`, but an array does. `Object.entries` turns the object into an array of pairs in key order, the array methods do the work, and `Object.fromEntries` turns the pairs back into a fresh object with the same order.

## Writing The Solution

Read the input, call `newMenu`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: raising the prices inside the old menu, which changes the data the caller still needs.

**Go from object to pairs, work on the pairs, and come back to a new object.**
