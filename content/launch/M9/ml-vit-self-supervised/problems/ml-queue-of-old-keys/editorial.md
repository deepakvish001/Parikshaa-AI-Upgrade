## Problem

**Run a few training steps in which new views are compared with keys kept in a ring, while a second model slowly follows the first.**

```text
Input       Output
1           0.000000 0.882275 2.068580
3 2 2 2 3   0
0.5 1 1     0.000000 1.000000
1 0         0.995211 -0.097754
0 1         -0.691130 0.722731
3 4
0 2
4 3
0 1
1 0
0 1
2 0
0 5
0 1
1 1
3 0
-1 1
```

Step 1 meets an empty ring and has the loss 0. Later the ring of three holds keys of two different steps, and the last key of step 3 lands in slot 2.

## Understand The Problem

- The loss uses the ring as it was before this step's keys.
- The keeper follows the asker that has just learned.
- Empty slots take no part; they are not zero keys.

> **Note:** In real training the ring holds tens of thousands of keys and `m` is about 0.999. The ring costs memory but no gradient.

## Coming Up With The Solution

### Example 1: a ring of 5 with 3 keys a step

Step 1 fills slots 0, 1, 2. Step 2 fills 3, 4 and then 0. Step 3 fills 1, 2, 3. The next slot is 4, and slots 4 and 0 still hold keys of step 2, the oldest ones.

**Why this example?** The batch does not divide the ring, so one write is cut in two by the end of the ring. Code that writes one straight piece fails right there.

### Brute force

Take one picture at a time and one ring key at a time. With 60 steps, 60 pictures and 2000 keys of 16 numbers that is over 100 million multiplications, too slow in plain Python.

### Optimal

Keep the ring as one array, with the next slot and the number of filled slots. Multiply the whole batch of unit rows by the filled part, put the own score in front and take one softmax. Its shares give the loss and the error of each row; one more product gives the whole change for the asker. Then the keeper follows, and the keys are written into slots counted modulo `Q`.

## Writing The Solution

Read the input, call `train_with_ring`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S n (Q d + D d)) and the extra space is O(Q d).

Common mistake: Storing the keys before the loss. Then each picture finds its own key among the strangers and is pushed away from it.

**Order is everything here: read, loss, learn, follow, store.**
