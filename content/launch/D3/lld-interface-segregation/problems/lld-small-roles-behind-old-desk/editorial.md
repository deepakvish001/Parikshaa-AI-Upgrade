## Problem

**Keep the old desk alive on top of the new small roles, and let a new clerk use only two of them.**

```text
Input                Output
8                    ok
shelf 50 10          8
receive pen 8        5
stockof pen          5
add cap 5            ok
sell pen 3           3
exchange pen cap 2   in:cap:5 out:pen:3 out:cap:2 in:pen:2 in:pen:3
refill pen
diary
```

The desk sees the 8 pens that came in without it, because it asks the counter each time. The clerk finds 7 and takes in 3.

## Understand The Problem

- `DeskAdapter` is a translator: old words in front, small roles behind.
- The refusal has two languages: `false` in the small roles, `-1` at the old desk.
- `RefillClerk` cannot give anything out, because nobody handed it an `Issuer`.

> **Note:** This shape is called an adapter. It lets old users move over one at a time.

## Coming Up With The Solution

### Example 1: a hostel store with soap

The shelf has room for 6 and holds 4 soaps. The old call `addStock` with 3 asks the receiver, which says `false`, so the desk returns `-1`. Then `sell` with 1 gives `3`.

**Why this example?** The rule about the room is in one place only, and the desk still answers correctly.

### Brute force

Let the old desk keep its own books and copy each change over. Every way in and out must remember the copy. The first one that forgets makes the two books differ, and nobody knows which is right.

### Optimal

Take three small objects in the constructor and keep no number. `addStock` and `sell` act first and count afterwards. `exchange` gives out first, so a refusal stops it before anything has moved. The clerk gets just a counter and a receiver.

```text
 old programs --> «interface» OldDesk      RefillClerk
                  5 methods                 |      |
                     ^                      |      |
                     |                      |      |
                 DeskAdapter                |      |
                  |    |   |                |      |
           +------+    |   +----> Issuer    |      |
           v           v                    |      |
        Counter     Receiver <--------------|------+
           ^                                |
           +--------------------------------+
```

## Writing The Solution

Make one `DeskAdapter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for the adapter and the clerk.

Common mistake: Asking for one object with all three roles, or for `Shelf` itself. Then the new roles are small only on paper, and three separate helpers do not fit.

**Let the old interface live on as a thin translator, and let nobody new depend on it.**
