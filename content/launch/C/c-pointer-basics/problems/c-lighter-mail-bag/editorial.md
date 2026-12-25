## Problem

**Which function points at the bag that must take the next parcel?**

```text
Input   Output
5 2     5 6
3       6 6
4 1 6   12 6
```

The bags start at 5 and 2, so blue takes 4 and becomes 6. Then red is lighter and takes 1, becoming 6. Both weigh 6, so red takes the parcel of 6.

## Understand The Problem

- `&red` and `&blue` are the places of two variables of `main`.
- The function returns one of these places, not a number.
- `main` adds the parcel through the returned address, so the function itself changes nothing.

> **Note:** on equal weights the red bag wins.

## Coming Up With The Solution

### Example 1: a tie after one parcel

Let red be 3 and blue be 8. `*blue < *red` is false, so the function returns `red`, and a parcel of 5 makes red 8. For the next parcel both are 8. The test is false again, so `red` is returned once more and red grows.

**Why this example?** the tie case is where `<` and `<=` give different answers.

### Brute force

`main` could compare the bags and add by hand. A function that returned the smaller weight would be useless: `main` could not tell which bag it came from, and adding to a returned number changes no bag.

### Optimal

A pointer says which variable is meant. Read both weights with `*`. If blue is strictly smaller, return `blue`; otherwise return `red`. Writing `*lighterBag(&red, &blue) += w` then changes exactly the chosen variable. Each parcel costs constant time. Returning the address of a variable that belongs to the caller is safe, because it lives after the function ends; the address of a local variable of the function would not.

## Writing The Solution

Read the input, call `lighterBag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `<=`, which gives tied parcels to the blue bag.

**Return the pointer when the caller must change the chosen variable.**
