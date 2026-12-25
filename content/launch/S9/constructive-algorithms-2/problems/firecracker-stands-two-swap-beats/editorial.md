## Problem

**Sort the rockets with the fewest beats of disjoint swaps.**

```text
Input   Output
3       2
2 3 1   1
        2 3
        1
        1 2
```

Three stands form one loop. Beat 1 and beat 2 each use one swap, and one beat is not enough.

## Understand The Problem

- Pairs inside one beat share no stand.
- One beat alone can only sort an arrangement made of swapped pairs.
- So the answer is 0, 1 or 2.

> **Note:** One beat works exactly when every loop has length 1 or 2.

## Coming Up With The Solution

### Example 1: a loop of four

Stands 1,2,3,4 hold rockets 2,3,4,1, so the loop is 1→2→3→4. Beat 1 swaps loop places 1 and 3 (stands 2 and 4): the row is `2 1 4 3`. Beat 2 swaps stands 1,2 and stands 3,4: all home.

**Why this example?** It shows both mirrors on a loop where beat 1 really moves something.

### Brute force

Try every set of disjoint swaps, then every pair of sets. The number of sets grows far too fast beyond about 10 stands.

### Optimal

Split p into loops and write each as c0, c1, ..., cL−1, where rocket on c_j belongs at c_{j+1}. Beat 1 swaps c_j with c_{−j}. Beat 2 swaps c_j with c_{1−j}, indices modulo L. A rocket goes from c_j to c_{−j} and then to c_{1+j}, which is exactly its home. Loops are independent, so all of them share the same two beats. Drop a beat that has no swaps.

## Writing The Solution

Read the input, call `swapBeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:firecracker-stands-two-swap-be-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: fixing one rocket at a time. Long loops then need many beats.

**Any rotation is two mirrors.**
