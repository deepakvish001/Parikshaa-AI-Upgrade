## Problem

**For many pairs of wishes, say whether a plan that follows every note can contain both.**

```text
Input     Output
3 2 4     NYNY
1 I 2 I
2 O 3 I
1 O 2 O
1 O 3 I
1 O 3 O
2 I 3 I
```

Scene 1 outdoors forces scene 2 indoors and then scene 3 indoors, so wishing scene 3 outdoors as well is impossible.

## Understand The Problem

- A note is an "or" of two choices.
- Each question is asked on its own.
- If the notes are already impossible, every answer is N.

> **Note:** Running the full check once per question costs about 40000 times 16000 steps.

## Coming Up With The Solution

### Example 1: a wish that defeats itself

Notes: (scene 1 O or scene 2 I) and (scene 1 O or scene 2 O). If scene 1 is indoors, scene 2 must be both, so scene 1 indoors is impossible by itself. Any question that asks for it gets N, whatever the other wish is.

**Why this example?** It shows that one wish alone can already be impossible, without any clash with the second.

### Brute force

Try all plans and look for one with both wishes. With 2000 scenes this is hopeless.

### Optimal

Each note gives two arrows. Find the strongly connected components; if some scene has both places in one component, answer N everywhere. Otherwise assuming a choice forces everything it reaches. A set of assumed choices can be completed exactly when none of them reaches the opposite of one of them. For two wishes P and R, that is: P does not reach not-P, R does not reach not-R, and P does not reach not-R (the fourth case is the same arrow reversed). Walk the components in Tarjan order, OR their reach sets together as bits, and each question costs three bit tests.

## Writing The Solution

Read the input, call `whichWishesWork`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:can-two-scenes-go-together-run]]

The time complexity is O(n + m + (n + m) · n / 64 + q) and the extra space is O(n^2 / 64).

Common mistake: testing only whether one wish reaches the opposite of the other, and forgetting that a wish can force its own opposite.

**In a satisfiable 2-SAT, assumptions fail only through a path to a negated assumption.**
