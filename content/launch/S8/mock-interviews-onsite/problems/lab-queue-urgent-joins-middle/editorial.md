## Problem

**Run the queue and report who is served at every S.**

```text
Input   Output
8       1 2 9 3
J 1
J 2
J 3
U 9
S
S
S
S
```

After patients 1, 2 and 3 join, the urgent patient 9 goes behind the first two. The four serves then give 1, 2, 9, 3.

## Understand The Problem

- `J x` adds at the back, `U x` adds in the middle, `S` removes from the front.
- With `len` people waiting, the urgent patient gets `(len + 1) / 2` people ahead.
- An `S` on an empty queue still gives an answer, `-1`.

> **Note:** With an odd length the extra person stays ahead of the urgent patient.

## Coming Up With The Solution

### Example 1: two urgent patients in a row

Start with 10, 20, 30, 40, 50. Five people wait, so an urgent 60 goes behind 30. Now six wait, so an urgent 70 goes behind the first three as well, ahead of 60: 10, 20, 30, 70, 60, 40, 50.

**Why this example?** It shows that the middle moves after every event, so it must be kept up to date and not found again.

### Brute force

Keep one list and insert at the middle index. Each insert shifts half the queue, and a linked list must walk to the middle. With 100000 events this grows to billions of steps in the worst case.

### Optimal

The only places you touch are the front, the back and the middle. Split the queue into two deques and keep the front one equal to the back one or larger by one. The urgent patient is pushed to the end of the front deque, a normal one to the end of the back deque, and serving pops from the start of the front. Then move at most one patient across to restore the sizes.

## Writing The Solution

Read the input, call `serveTokens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lab-queue-urgent-joins-middle-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: balancing only after urgent events. A serve or a join changes the middle too.

**To stand in the middle quickly, hold the queue as two balanced halves.**
