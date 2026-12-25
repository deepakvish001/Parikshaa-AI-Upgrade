## Problem

**Order the files so that the waiting payments are smallest, and report the total and the order of clients.**

```text
Input   Output
3 4 2   95
3 1 4   3 1 2
1 4
2 1
1 3
3 5
```

The clients' jobs are 9, 3 and 7 minutes. Client 3 has the fewest minutes per rupee. Clients 1 and 2 are tied at 3 minutes per rupee, so the smaller number goes first.

## Understand The Problem

- A client is paid until the last of their files, so earlier files of that client cost nothing by themselves.
- Every change of client costs `s` minutes, including the first one.
- The total can pass 32 bits.

> **Note:** The files may be mixed, but mixing never helps. Moving a client's earlier files next to their last file finishes nobody later.

## Coming Up With The Solution

### Example 1: two clients where file order misleads

Take `s` = 0, client 1 with rate 10 and files of 1 and 50 minutes, client 2 with rate 9 and two files of 10 minutes. The jobs are 51 and 20 minutes. Client 2 first pays 180 + 710 = 890. Client 1 first pays 510 + 639 = 1149.

**Why this example?** The single 1 minute file looks very cheap, yet client 1 should wait.

### Brute force

Try every order of the files and count the cost. With more than about ten files the number of orders is too large.

### Optimal

Each client becomes one job of `s` plus the sum of their minutes. Compare two neighbouring jobs A and B: only their own payments change when they are swapped. A first is better exactly when `time[A] * rate[B] < time[B] * rate[A]`. This rule is consistent, so sort all jobs by it, break ties by client number, and walk once with a running clock.

## Writing The Solution

Read the input, call `pressOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:print-shop-client-waiting-char-run]]

The time complexity is O(m + n log n) and the extra space is O(n + m).

Common mistake: applying the rule to single files. A file that is not the last one of its client is paid nothing on its own.

**First find what is really paid for, then sort by time per rupee.**
