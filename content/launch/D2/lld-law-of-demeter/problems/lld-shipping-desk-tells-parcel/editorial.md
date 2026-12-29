## Problem

**Move the decision from the desk into the item that knows the facts.**

```text
Input                           Output
11                              yes
parcel saree pune customs goa   no
close saree                     yes
stick saree                     yes
close saree                     no
send saree                      yes
send saree                      yes
close saree                     goa
send saree                      no
where saree                     2
send saree
moved
```

The first `send` reaches `customs`: yes. There the parcel is open: no. Closed again: yes. At `goa` the route ends, so there are two moves in all.

## Understand The Problem

- `moveOn` decides, moves and answers in one call. Nobody outside sees a half-made step.
- The desk tells an item exactly once each time, because the telling itself can count, as for the envelope.
- The route belongs to the parcel, so it keeps its own copy.

> **Note:** This is called "tell, don't ask". Asking for parts and deciding outside spreads one rule over many places.

## Coming Up With The Solution

### Example 1: a book sent home from the hostel

Route kochi, customs, surat. With a label and closed, the first `sendAll` brings it to customs. The second moves nothing. After `close`, the third brings it to surat: 2 moves.

**Why this example?** The customs rule works in `sendAll` although nobody wrote it there.

### Brute force

Add the customs rule to both copies of the check in the desk, and a branch for envelopes. The next rule needs the same two places again.

### Optimal

`Parcel` keeps everything private and offers `moveOn`. `Desk.send` tells the item and counts a yes. `Desk.sendAll` calls `send` for each name, so there is one place for telling and one for counting.

```text
   Desk ------ tells ------> «interface» Movable
   take, send, sendAll        moveOn(), place()
   moved, where                  ^          ^
                                 |          |
                              Parcel     Envelope
                       route, label,     (the program's)
                       seal, position
                       stickLabel, close, open
```

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a send, O(n) for all and the extra space is O(n).

Common mistake: Putting the customs rule into `send` of the desk. It looks right with single sends, and parcels moved by `sendAll` slip through customs still closed.

**Whoever has the facts should make the decision.**
