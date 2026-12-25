## Problem

**How do you price a parcel with several layers when each layer builds on the one inside it?**

```text
Input       Output
2           item 100 300
0 100 300   item+box 215 600
1 200 400
```

A gift box with goods 200 and card 20 starts as a box of 215. One tenth of that is 21, so the cost is 256, and the weight is 400 plus 200 plus 50. The courier parcel weighs 550 grams, which starts two blocks.

## Understand The Problem

- A `CourierBox` is also a gift box, a box and a pack.
- The postage uses the weight of the whole parcel, not only of the goods.

> **Note:** a started block counts in full.

## Coming Up With The Solution

### Example 1: a light parcel by post

Take goods 40, 100 grams, card 3 and km 5. The box makes it 55 rupees and 300 grams. The gift layer adds 5 and 3, giving 63, and the weight is 350. One block is started, so the courier adds 5 and prints 68.

**Why this example?** every layer can be seen adding once, on top of the one below.

### Brute force

Writing the full formula for each type from the goods alone works, but the box rule is then repeated in three places.

### Optimal

Each class overrides a method, calls the same method with `super`, and adds its own part. The label and the weight grow the same way. Inside `CourierBox`, a plain call to `grams()` runs the version of this object, which is the gift box weight, since `CourierBox` does not override it. The constructors pass the older values up and keep only the new field.

## Writing The Solution

Make one `CourierBox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: rounding the number of blocks down, or taking the tenth after adding the card.

**Each layer should know only what it adds.**
