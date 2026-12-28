## Problem

**Follow the shape of the data through the layers and name the first layer that cannot take it.**

```text
Input   Output
2       5 4 5
4 3 2   2 4 2
3 5     0
5 2     4 2 4
2 6 3   2
6 4
3 4
4 1
```

In case 1 the 3 columns meet a `W` with 3 rows and become 5, then the 5 become 2. In case 2 layer 2 wants 3 columns and gets 4.

## Understand The Problem

- `n` is the number of examples. No layer changes it.
- The rows of `W` belong to the numbers coming in, its columns to the neurons.
- The bias has one number per neuron, so its length is the columns of `W`.

> **Note:** Most errors in a first network are shape errors. Being able to say each shape before running the program finds them quickly.

## Coming Up With The Solution

### Example 1: a small three-layer chain

`n = 2`, `d = 5`, shapes `(5, 3)`, `(3, 3)`, `(4, 1)`. Columns coming in: 5. Layer 1 fits and 3 come out. Layer 2 fits and 3 come out again. Layer 3 wants 4 but gets 3: the answer is 3, after two triples `(3, 2, 3)`.

**Why this example?** A layer that keeps the number of columns looks as if nothing happened, yet the next check still uses its output.

### Brute force

Make real tables full of zeros and multiply them. It works for small sizes, but with a million rows and columns the tables would need far more memory than any computer has.

### Optimal

The multiplication needs only one thing to agree: the columns of what comes in and the rows of `W`. So keep that single number. Start with `d`. For each layer compare, note the triple, and replace the number with the columns of `W`. The first layer that disagrees ends the walk.

## Writing The Solution

Read the input, call `layer_shapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: Comparing every layer with `d`, the size of the first input. Only layer 1 sees that input; every later layer sees the output of the one before.

**Columns out of one layer are the columns into the next.**
