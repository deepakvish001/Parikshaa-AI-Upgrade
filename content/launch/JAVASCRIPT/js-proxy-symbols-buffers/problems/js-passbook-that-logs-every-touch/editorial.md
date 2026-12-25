## Problem

**How can every action on an object be noted without changing how the object behaves?**

```text
Input           Output
7 100 2         100 | get balance
4               150 | get deposit; get balance; set balance 150 ok; get visits; set visits 3 ok; get balance
get balance     ok | set nominee 3 ok
pay 50          no | has phone no
set nominee 3   balance=150 visits=3 id=7 nominee=3
has phone
```

`pay 50` first reads `deposit` from the view. The method then runs with `this` set to the view, so reading and writing `balance` and `visits` go through the traps again.

## Understand The Problem

- The log shows what really happened, so a refused write ends with `no`.
- A method called on the view works on the view, not on the account behind it.

> **Note:** each trap has a twin in `Reflect` with the same arguments.

## Coming Up With The Solution

### Example 1: a write the account refuses

Write 8 to the locked `id`. The `set` trap calls `Reflect.set`, which tries the write and returns `false`. The trap pushes `set id 8 no` and returns `false`. Had it returned `true`, JavaScript would throw a `TypeError`, because a proxy may not claim that it changed a locked field.

**Why this example?** the answer of `Reflect` is both the word in the log and the return value of the trap.

### Brute force

Write an object with `read(name)` and `write(name, value)` that log and then use the account. It sees only the calls made to it. Code that writes `view.balance`, and `this.balance` inside `deposit`, goes past it.

### Optimal

A `Proxy` catches the language operations themselves. In `get` log the name and return `Reflect.get` with the receiver. In `set`, `deleteProperty` and `has`, first call the `Reflect` twin, then log its answer and return it. Method calls need no extra work: the function you return is called on the view, so its `this` is the view.

## Writing The Solution

Read the input, call `watched`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: binding functions to the account in the `get` trap; the method then works silently and the log loses five lines.

**Trap the operation, let `Reflect` do it, and report what it answered.**
