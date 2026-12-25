## Problem

**Which collection gives a pile where the newest letter leaves first?**

```text
Input          Output
4              meera
push 1 meera   meera
move 1         -
show 2         0 1
pop 1
```

The only letter is moved to table 2. Table 2 then shows it, table 1 is empty, and the sizes are 0 and 1.

## Understand The Problem

- All work on a pile happens at one end, the top.
- `moveTo` touches two piles, and each object must keep its own letters.

> **Note:** an empty pile answers `-` and stays empty.

## Coming Up With The Solution

### Example 1: moving a whole pile

Table 1 gets `a` and then `b`, so `b` is on top. The first move takes `b` and puts it on table 2. The second move takes `a` and puts it on top of `b`. Table 2 now reads `a b` from top to bottom.

**Why this example?** moving letters one by one turns their order around, which shows that only the top is ever touched.

### Brute force

Keep an `ArrayList` and treat index 0 as the top. It gives the right answers, but each `add(0, x)` and `remove(0)` shifts every other letter, so a long pile costs more and more per command.

### Optimal

An `ArrayDeque` is Java's usual stack. `push` adds at the head, `pop` removes from the head and `peek` reads it, each in constant time. Iterating over the deque starts at the head, so joining its elements already gives top to bottom. The field is not `static`, so each table has its own deque. `moveTo` checks for an empty pile first, then pops and pushes on `other`.

## Writing The Solution

Make one `MailPile`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) plus the letters shown and the extra space is O(n).

Common mistake: calling `poll` on an empty pile and pushing the `null` it returns; an `ArrayDeque` throws `NullPointerException`.

**One end only: push, pop and peek make an ArrayDeque a stack.**
