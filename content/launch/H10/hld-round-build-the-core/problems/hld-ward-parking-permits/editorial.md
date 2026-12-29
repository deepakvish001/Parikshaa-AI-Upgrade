## Problem

**Give, check and cancel permits so that no failure of the store and no repeated request makes a wrong one.**

```text
Input                Output
10                   no answer
lost                 P1
issue 3 r1 KA5 10    already P1
issue 3 r1 KA5 10    no answer
issue 4 r2 KA5 30    P2
down                 P2
issue 5 r3 KA8 2     none
issue 5 r3 KA8 2     P3
check 6 KA8
check 7 KA8
issue 13 r2 KA5 30
```

`r1` is saved although its answer is lost, so its repeat returns `P1`. `r3` is not saved the first time, so it gets `P2` with no gap. `P2` ends on day 7, and `P1` on day 13, when `r2` can have `P3`.

## Understand The Problem

- The service object lives for one call; the store is the only memory.
- `no answer` tells the app nothing about whether the permit exists.
- A store read by key needs a key for each way of asking: by request, by plate, by permit.

> **Note:** The end of a permit is compared with `now` when somebody asks. No job has to delete old permits.

## Coming Up With The Solution

### Example 1: a failure in the middle

Suppose the number was saved in a write of its own. `last` becomes 1, then the write of the permit fails. The repeat takes 2: `P1` never exists, and the ward's register has a hole.

**Why this example?** One write for everything leaves only two possible worlds after a failure: all of it or nothing. The repeat is right in both.

### Brute force

Keep one list of permits and walk through it for each call. With 4000 calls a call looks at up to 4000 permits, and a real store would have to read all of them.

### Optimal

First read the request's key; a hit ends the matter. Then follow plate to newest permit and compare its end with `now`. Only then take the next number, and write number, permit, plate and request in one dict. That is 4 reads and 1 write at most.

## Writing The Solution

Make one `PermitService`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(q).

Common mistake: Saving the request id after the permit, "to be tidy". A failure between the two makes a permit whose own request does not know it, and the repeat hears `already`.

**Save the answer in the same write as the thing it speaks of.**
