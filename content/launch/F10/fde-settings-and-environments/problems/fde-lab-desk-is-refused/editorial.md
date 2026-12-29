## Problem

**Find the address the call really came from, and see whether the allow list holds it.**

```text
Input
2
{"peer": "10.9.0.1", "header": "10.4.2.7", "proxies": ["10.9.0.1"], "allow": ["10.4.2.0/24"]}
{"peer": "203.0.113.50", "header": null, "proxies": ["10.9.0.1"], "allow": ["10.4.2.0/24"]}

Output
{"client": "10.4.2.7", "ok": true}
{"client": "203.0.113.50", "ok": false}
```

The proxy wrote `10.4.2.7`, whose first 24 bits fit the entry. The outside caller came directly, and no entry fits him.

## Understand The Problem

- `peer` cannot be written freely by the caller; the header can.
- Every trusted proxy vouches for one address, the one to its left.
- `/n` counts bits, not numbers: `/20` ends in the middle of the third one.

> **Note:** `ipaddress` in Python's library knows networks; the walk through the header stays your own work.

## Coming Up With The Solution

### Example 1: a pharmacy with one proxy and a `/30`

The proxy is `10.9.0.2`, the header `10.4.2.7, 10.4.2.14`, the entry `10.4.2.12/30`. From the right, `10.4.2.14` is no proxy, so it is the client. 12 to 15 share the first 30 bits: allowed. `10.4.2.7` is never read.

**Why this example?** The left address looks just as good and has nothing to say.

### Brute force

Put `peer` behind the header, take proxies off the right end as long as there are any, and compare addresses written as 32 zeros and ones. Easy to believe, and with short headers just as fast.

### Optimal

Clean `peer`. If it is no proxy, it is the client. Otherwise walk through the header from the right, skip proxies, and stop at the first other part; if that is no address, refuse. Turn client and entry into numbers and compare them after a shift by `32 - n`.

## Writing The Solution

Read the input, call `check_caller`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h + a) per call, h the parts of the header and a the entries and the extra space is O(h).

Common mistake: Taking the leftmost address. Every test from inside the building passes, and everybody outside can choose his own address.

**Believe a line of the header only as far as you know who wrote it.**
