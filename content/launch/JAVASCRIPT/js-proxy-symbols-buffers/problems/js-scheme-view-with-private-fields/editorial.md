## Problem

**How can private names be hidden while passbooks that inherit from the view keep working?**

```text
Input                   Output
1000 5 4321 1 7         50
read 0 interest         ok
write 1 principal 200   10
read 1 interest         1000
read 0 principal        -
read 1 _pin             no
has 0 _pin              principal rate interest deposit
keys 0
```

Writing `principal` on passbook 1 reaches the `set` trap with the passbook as receiver, so the passbook gets its own field. Its `interest` is then computed from 200, and the scheme keeps 1000.

## Understand The Problem

- A passbook asks the view only for what it does not have itself.
- A getter or setter found through the view must run with `this` equal to the passbook.

> **Note:** the receiver is not always the proxy.

## Coming Up With The Solution

### Example 1: interest of a passbook

The scheme has principal 300 and rate 10. A passbook writes `principal` 50. Reading `interest` on it finds nothing of its own, so the `get` trap runs with the passbook as receiver. `Reflect.get(target, "interest", receiver)` calls the getter with `this` set to the passbook, which reads 50 and, through the view, rate 10. The answer is 5. With `target[name]` it would be 30.

**Why this example?** one missing argument changes whose money is counted.

### Brute force

Copy the public fields into a new object. It hides `_pin`, but later deposits at the counter never reach the copy, and copying a getter keeps only its value of that moment.

### Optimal

Five traps cover the five operations. For a name that starts with `_`, return `undefined` or `false`, or leave it out of the list of `ownKeys`. For every other name call `Reflect.get`, `set`, `has`, `deleteProperty` or `ownKeys` and return its answer. In `get` and `set` pass the receiver on. Then a child of the view behaves like a child of any object, and a refused write is reported as refused.

## Writing The Solution

Read the input, call `counterView`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: calling `Reflect.set(target, name, value)` without the receiver; one customer's deposit then changes the scheme for all.

**Forward with `Reflect` and hand over the receiver.**
