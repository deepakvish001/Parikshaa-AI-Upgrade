## Problem

**Which class counts the free copies of a book and can be printed directly?**

```text
Input       Output
godan 2     godan: 1 of 2 free
nirmala 1   godan: all 2 out
3           nirmala: all 1 out
1 1
1 1
1 2
```

`godan` starts with 2 free. The first loan leaves 1, the second leaves 0, so the card changes to the `all 2 out` form. `nirmala` owns 1 copy and is out after one loan.

## Understand The Problem

- The card printed after a refused request is the unchanged card.
- The two books are separate objects with separate counts.

> **Note:** the word `free` disappears from the card when no copy is left.

## Coming Up With The Solution

### Example 1: a single copy

A book `ramu` has 1 copy. `takeBack()` does nothing, the card says `ramu: 1 of 1 free`. `lend()` makes free 0, the card says `ramu: all 1 out`. Another `lend()` changes nothing, and `takeBack()` brings free back to 1.

**Why this example?** it visits both ends of the count and both forms of the text.

### Brute force

`main` could read the fields and glue the text together at every print. Then the fields must be open to it, and the rule for the empty shelf has to be copied to every print.

### Optimal

Keep `title`, `copies` and `free` private. `lend` lowers `free` only when it is above zero, `takeBack` raises it only when it is below `copies`. Override `public String toString()` to choose between the two forms and return the string. `println` calls this method by itself, so the program around the class never needs to know the fields.

## Writing The Solution

Make one `Book`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `toString` without `public`, which does not compile, or printing inside it and returning an empty string, which puts the text in the wrong place.

**Give a class its own text once, and every print of it is right.**
