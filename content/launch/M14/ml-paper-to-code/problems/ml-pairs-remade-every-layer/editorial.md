## Problem

**Pair guesses with objects in every decoder layer at the smallest total cost, and return the losses and their gradient for all scores and boxes.**

```text
Input                    Output
1                        0
2 1 2 1                  0 0.69314718 0.50000000 0.87777778
1 5 2 0.5                -0.16666667 0.16666667
1                        9.31604938 -5.00000000 -5.06419753 -7.97530864
0 0.5 0.5 0.4 0.4        1
0 0 0.65 0.45 0.3 0.2    1 0.12692801 0.21000000 0.39794275
0 0 0.15 0.25 0.1 0.3    -0.03973431 0.03973431
0 2 0.95 0.85 0.2 0.2    12.06578160 5.00000000 -5.63328850 7.71767579
2 0 0.55 0.52 0.36 0.5   6.92151626 0.54181725 21.51557495
```

Layer 1 pairs the object with guess 0 at the cost 1.7556 and layer 2 with guess 1. The box loss of layer 1 is 0.5, the four differences 0.15, 0.05, 0.1 and 0.2 together, and the GIoU loss is 1 - 0.1222.

## Understand The Problem

- The cost uses the probability, the loss its logarithm.
- Each layer divides by the weights of all pictures together and by the number of all objects.
- Only paired guesses get a box gradient, but every guess gets a score gradient.

> **Note:** A guess that is dropped in one layer can be taken in the next. Such changes are frequent early in training and are one reason why this kind of detector learns slowly.

## Coming Up With The Solution

### Example 1: two objects that want the same guess

Costs of guesses 0, 1, 2 for object A are 1, 2, 9 and for object B 1, 6, 8. B alone takes guess 0. If A came first and took guess 0, B would pay 6: together 7. With A on guess 1 and B on guess 0 the sum is 2 + 1 = 3. When B arrives, the chain "B takes 0, A moves to 1" costs 1 + (2 - 1) = 2 more than A's 1.

**Why this example?** It shows that an object already served must be able to move.

### Brute force

Try every way to hand out the guesses. With 100 guesses and 30 objects there are more ways than atoms in the universe.

### Optimal

Add the objects one at a time. Each new one starts a shortest path through "take this guess, its owner looks for another", with prices that keep all steps at 0 or more; that is about M² · Q steps. For the scores the gradient is `v · (p - target) / sum of v`. For the box, L1 gives signs. In GIoU each edge of the guess belongs to the shared area if it is the inner one, or to the surrounding box if it is the outer one; add up the edges for the centre, and take half the difference for the size. Work with logarithms of the softmax so that large scores stay exact.

## Writing The Solution

Read the input, call `decoder_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K S (Q C + M^2 Q)) and the extra space is O(K S Q C).

Common mistake: Leaving out the surrounding box in the gradient. For boxes that do not touch, it is the only part that pulls the guess closer.

**Pair by probability, learn by logarithm, and pair again at every layer.**
