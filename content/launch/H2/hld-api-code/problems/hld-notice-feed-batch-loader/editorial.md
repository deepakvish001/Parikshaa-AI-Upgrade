## Problem

**Collect the asks of a tick, send each different key once in calls of at most `limit`, and give each ask its answer in the asked order.**

```text
Input           Output
11              call p9 p4
2               call p5
set p4 Kavita   n1 Zoya
set p7 Harish   n2 Kavita
set p9 Zoya     n3 Zoya
ask n1 p9       n4 unknown
ask n2 p4       call p7
ask n3 p9 p7    n3 Harish
ask n4 p5
tick
tick
tick
```

`p9`, `p4` and `p5` are three keys, so with a limit of 2 there are two calls. `p5` is not in the register and gives `unknown`. `p7` is asked from inside a reply and waits one tick.

## Understand The Problem

- A feed of 40 notices would make 40 calls by itself, most of them for the same few people.
- The register owes you neither your order nor a row for each key.
- `None` and `FAILED` are different news: no such person, or no idea at the moment.

> **Note:** The loader makes the first ask of a tick wait a little so that the others can travel with it.

## Coming Up With The Solution

### Example 1: a missing row in the middle

The keys are `k3`, `k1`, `k2` with a limit of 5. The register returns `(k2, Uma)` and `(k3, Ravi)`. In a dictionary, `k3` gives Ravi, `k1` gives nothing and so `None`, and `k2` gives Uma.

**Why this example?** By position, `k3` would get Uma and `k1` would get Ravi: two wrong names and no error.

### Brute force

For each ask, search the list of different keys. With 2000 asks in a tick that is up to 4 million steps, and it hides the simple idea of a table by key.

### Optimal

Take the list of asks and leave an empty one in its place, before any call. Keep each key at its first place, cut the keys into pieces of `limit`, and put all rows into one dictionary. Then go through the asks and answer each by its key. A failed piece fills in `FAILED` for its own keys only.

## Writing The Solution

Make one `Loader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a) per tick for a asks and the extra space is O(a).

Common mistake: Emptying the list after the replies. All tests with single asks pass, and the first notice that needs a second name after the first waits for ever.

**Send keys once, match answers by key and never by position, and close the tick before you answer it.**
