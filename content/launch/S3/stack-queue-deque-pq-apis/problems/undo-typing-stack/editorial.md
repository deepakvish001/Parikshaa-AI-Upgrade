## Problem

**A text box gets `q` commands: `type c` adds the letter `c` at the end, `undo` removes the letter typed last (if there is one), and `print` shows the text. For every `print`, output the current text, or `EMPTY` if it has no letters.**

```
Input:
12
type c
type a
type r
print
undo
type t
print
undo
undo
undo
undo
print

Output:
car
cat
EMPTY
```

The first `undo` removes the `r`, so `t` turns "car" into "cat". The 4th `undo` in a row finds the text empty and does nothing.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** `undo` removes the **newest** letter. The letter typed last is the first one to go. That rule has a name: last in, first out, or **LIFO**. A container that works this way is a **stack**.

Break the statement into parts:

- **`type c`** puts 1 letter at the end of the text.
- **`undo`** takes 1 letter off the end. If the text is empty, nothing happens. It must not crash.
- **`print`** reads the whole text from the first letter to the last. It changes nothing.

The shape of the solution:

```
text = empty stack
type c -> push c
undo   -> if not empty: pop
print  -> show the stack from bottom to top, or EMPTY
```

### Questions about the input

- How many commands? **1 to 10^5.**
- What can be typed? **Only lowercase letters `a` to `z`.** So the text can never be the word `EMPTY` in capitals.
- How much is printed? **At most 4 · 10^5 letters over all prints.** So printing the whole text every time is fine.

### Questions about the output

- One line per `print`, in order: the text, or `EMPTY`. There is at least 1 `print`.

## Coming Up With The Solution

Let's run some commands by hand.

**Example 1:** the sample above → `car`, `cat`, `EMPTY`.

**Why this example?** An `undo` comes between 2 prints, so we see which end it takes from. It also ends with an `undo` on an empty text.

**Example 2:** `undo`, `print`, `type z`, `print` → `EMPTY`, `z`.

**Why this example?** The very first command is an `undo`. A program that never checks for an empty text breaks right away.

**Example 3:** `type a`, `type a`, `type b`, `undo`, `print`, `undo`, `print` → `aa`, `a`.

**Why this example?** The same letter is typed 2 times. The `undo` must remove the `b` at the end, not the `a` at the start. If it took from the start, the first print would be `ab`.

Observations:

- Every change happens at the **end** of the text. Nothing ever touches the start or the middle.
- So a stack is enough. Its top is the last letter of the text, and its bottom is the first letter.

### Brute force

Keep the text as a plain string and build a new string on every change.

```
s = ""
type c -> s = s + c
undo   -> s = s without its last letter
print  -> show s, or EMPTY
```

This is correct, and it is short. But in many languages `s + c` and "s without its last letter" make a whole new copy of the string. With a text of 10^5 letters and 10^5 commands, that is up to 10^10 copied letters. A stack changes 1 letter per command instead.

### Optimal

Use a stack of letters. `type` pushes, `undo` pops after an empty check, `print` reads it bottom to top. Each `type` and `undo` is O(1).

The 2 main languages give us the stack in different ways.

- **C++:** `std::stack<char>` has `push`, `top`, `pop`, `empty` and `size`, and nothing else. It shows only the top. It has no way to read the letters below it, so it cannot print the text. `std::string` has the same 3 stack calls: `push_back(c)`, `back()` and `pop_back()`. It can also be printed whole. So the C++ solution uses a `string` as the stack.
- **Java:** use `ArrayDeque<Character>`. `push(c)` puts on the top, `pop()` takes the top off, `peek()` reads it, `isEmpty()` checks. To print, walk it with `descendingIterator()`, which goes from the bottom (the first letter) to the top.

> **Note:** In Java, do not use `java.util.Stack`. It is an old class built on `Vector`, every call is synchronised, and it lets you reach into the middle. `ArrayDeque` is the stack the Java docs recommend.

Now the empty check. In C++, `pop_back()` on an empty string is undefined behaviour: it may seem to work and then break something later. In Java, `pop()` on an empty `ArrayDeque` throws `NoSuchElementException`. A student writes `text.pop();` for every `undo`. The program crashes on the 4th `undo` of the sample with a runtime error. The fix is 1 line: `if (!text.isEmpty()) text.pop();`.

> **Note:** Java gives you 2 ways to remove the top. `pop()` throws on an empty deque. `poll()` returns `null` instead. Both are fine if you check first. Just know which one you called.

Now the tempting wrong turn. Some students keep the letters in a `deque` or a queue and call `pop_front()` on `undo`. The letters come out in the order they went in. **But this gives the wrong answer!** That is first in, first out, the rule of a queue. In the sample, "car" loses its `c` instead of its `r`, and the second print shows `art` instead of `cat`. For `undo`, the newest letter must go first. That is the whole difference between a stack and a queue.

## Writing The Solution

Sanity checks first:

- Does an `undo` on an empty text do nothing, with no crash?
- Does `undo` remove the last letter, not the first?
- Does `print` show the letters from first to last, and `EMPTY` for an empty text?

[[code-tabs]]

C++ uses `std::string` with `push_back` and `pop_back`, checked with `empty()`. Java uses `ArrayDeque<Character>` with `push` and `pop`, checked with `isEmpty()`, and prints with `descendingIterator()`. Python's list is a stack (`append` and `pop`). JavaScript's array is one too (`push` and `pop`). C keeps a `char` array and a count of letters.

## Testing / Reflection

Let's run the code on the first sample, 1 command at a time.

[[visual:undo-typing-dry-run]]

**Time complexity:** O(q + P), where P is the number of printed letters: each `type` and `undo` is O(1), and each `print` costs the length of the text. The brute force copied the whole string on every change.

**Space complexity:** O(q) for the stack.

Interesting observations:

- **A stack is the right tool when every change happens at one end.** Undo in editors, the back button of a browser and the calls of a program all work this way.
- **The container must also allow the reads you need.** `std::stack` is enough for undo, but not for printing, so C++ picks `string`. Java's `ArrayDeque` can do both.
- **Every pop needs a plan for the empty case.** In C++ it is undefined behaviour, and in Java it is an exception.

Common mistakes:

- Calling `pop()` on an empty `ArrayDeque` (Java) or `pop_back()` on an empty `string` (C++).
- Removing from the front, which is queue behaviour.
- Printing a Java `ArrayDeque` from the front. The front is the top, so the text comes out reversed. Use `descendingIterator()`.

Related problems in this chapter: `bracket-depth-check` (a stack of open brackets) and `ticket-counter-queue` (the same kind of commands, but first in, first out).

Interview follow-ups:

- **What if there is also `redo`?** Keep a second stack. `undo` pops a letter from the text and pushes it on the redo stack. `redo` moves it back. A new `type` clears the redo stack.
- **What if `undo k` removes the last k letters?** Pop k times, or at most the number of letters left. Each letter is pushed once and popped once, so the total work is still O(q).

**Revision card:** undo of the newest letter is LIFO, a stack. C++: `string` with `push_back`, `back`, `pop_back`, since `std::stack` cannot print. Java: `ArrayDeque` with `push`, `pop`, and `descendingIterator()` to print; never `java.util.Stack`. `pop()` on an empty deque throws (RE). Removing from the front is a queue (WA).

**The newest letter leaves first: that is a stack, and every pop checks for empty first.**
