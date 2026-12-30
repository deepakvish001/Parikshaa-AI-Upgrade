## Problem

**Follow each server's health from its checks, and give each request the next server that is in.**

```text
Input          Output
14             p1
2 2 p1 p2 p3   p3
bad p2         p1
bad p2         p3
pass           p1
pass           p2
pass           p3
good p2
bad p2
good p2
pass
good p2
pass
pass
pass
```

`p2` goes out after 2 bad answers, and the requests go to `p1` and `p3`. A good, a bad and a good answer leave it out. The next good one completes 2 in a row, and the turn reaches `p2` again.

## Understand The Problem

- An answer either agrees with the present state or speaks against it.
- The way out and the way back have limits of their own, because a wrong step costs differently in each direction.
- The turn belongs to the full list, so a server that goes out does not disturb the others.

> **Note:** `check` never moves the turn, and `pick` never changes a server's health.

## Coming Up With The Solution

### Example 1: a server that is not sure of itself

Take `n` 2 and `m` 3, and the answers bad, bad, good, good, bad, good, good, good. The second bad one puts the server out. The 2 good ones count to 2, the bad one sets them to 0, and only the last 3 bring it back.

**Why this example?** With a single good answer as proof, this server would be back in the turns at the third answer, and would still be there when its next bad answer comes.

### Brute force

Keep each server's whole history and play it again for each request. With 2000 lines that is thousands of steps for one answer, though only the last few answers matter.

### Optimal

Keep for each server its state and one count of answers against that state. An answer that agrees sets it to 0. One that disagrees adds 1, and at the limit the state flips and the count starts at 0. `pick` walks from the turn over the full list, and if nobody is in it accepts everybody.

## Writing The Solution

Make one `Healthy`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per check, O(s) per request with s servers and the extra space is O(s).

Common mistake: Refusing all requests when every check fails. Often the checker or its network is ill and not all servers at once; sending in turn then loses little, and refusing loses everything.

**Believe a change of health only after several answers in a row, and doubt the checker when it says that all are dead.**
