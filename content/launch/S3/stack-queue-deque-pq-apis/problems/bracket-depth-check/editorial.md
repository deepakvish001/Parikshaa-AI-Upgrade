## Problem

**For each string of `()[]{}`, print `NO` if its brackets are not balanced, or `YES` and the largest number of brackets that are open at the same moment.**

```
Input:
4
([]{})
([)]
((
{[()()]}

Output:
YES 2
NO
NO
YES 3
```

In `([]{})` the round bracket stays open while first a square pair and then a curly pair open and close inside it. So at most 2 brackets are open at once. In `([)]` the `)` arrives while `[` is still open, so the 2 pairs cross. In `((` nothing is ever closed. In `{[()()]}` a curly, a square and a round bracket are open together, so the depth is 3.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **There are 3 kinds of brackets.** Round `()`, square `[]` and curly `{}`. A closer can only close an opener of its own kind. A `]` can never close a `(`.
- **Every opener must be closed later.** If an opener is still waiting when the string ends, the answer is `NO`.
- **Every closer must close something.** A closer that arrives when nothing of its kind is open is a mistake, and the answer is `NO`.
- **Pairs never cross.** `([)]` has the right number of each kind, but the round pair starts outside the square pair and ends inside it. That is not allowed.
- **The depth only matters for a balanced string.** It is the largest number of brackets that are open at the same moment while we read from left to right.
- **The strings are independent.** Each one starts from nothing.

The shape of the solution, before we know it:

```
read T -> for each string: walk it once, left to right -> print NO, or YES and the depth
```

> **Note:** The rule "pairs never cross" is the heart of this problem. It says: when a closer arrives, it must close the opener that was opened **most recently** and is still open. The last one in is the first one out. That is exactly what a stack gives us, and that is why this problem sits in the chapter about stacks, queues and heaps.

### Questions about the input

- How many strings? **From 1 to 10^4.**
- How long is 1 string? **From 1 to 2 · 10^5 characters.** All strings together have at most 5 · 10^5 characters. So 1 pass over every character is cheap, but a pass over the whole string for every character is not.
- Can a string have other characters, like spaces or digits? **No.** Only the 6 bracket characters.
- Can a string have odd length? **Yes.** An odd-length string can never be balanced, because every bracket needs a partner. Our solution will say `NO` for it without a special rule.

### Questions about the output

- How many lines? **Exactly `T`**, 1 per string, in order.
- What is on a line? `NO`, or `YES`, a space and the depth. A balanced string is never empty here, so its depth is at least 1.
- How big can the depth be? At most half the length, so at most 10^5. A plain `int` holds it easily.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `([]{})`, `([)]`, `((`, `{[()()]}` → `YES 2`, `NO`, `NO`, `YES 3`.

**Why this example?** It has 1 string of each important type. The 1st is balanced with pairs side by side inside another pair. The 2nd has crossing pairs but correct counts. The 3rd has openers that never close. The 4th mixes all 3 kinds and goes 3 deep. A solution that only counts brackets prints `YES` for the 2nd string. A solution that forgets the end check prints `YES` for the 3rd.

**Example 2:** `)(`, `()`, `]` → `NO`, `YES 1`, `NO`.

**Why this example?** 2 of the 3 strings start with a closer. At that moment nothing is open. A program that looks at the top of an empty stack, or pops it, is in trouble right at the 1st character. In C++ that is undefined behaviour. In Java it throws an exception.

**Example 3:** `{}[]()`, `[[[[]]]]` → `YES 1`, `YES 4`.

**Why this example?** It separates "depth" from "number of pairs". `{}[]()` has 3 pairs, but each pair closes before the next one opens, so the depth is 1. `[[[[]]]]` has 4 pairs, and all 4 openers are open before the 1st closer, so the depth is 4.

What did we do by hand? For `{[()()]}` we read from the left. We kept in our head a little list of brackets that were still open: `{`, then `{[`, then `{[(`. When `)` came, we checked the **last** bracket in that list, saw `(`, and crossed it off. Then `(` again, then `)` again. Then `]` came, and the last open bracket was `[`, so we crossed it off. Then `}` closed `{`. The list was empty at the end, so the string was balanced. The longest the list ever got was 3, and that is the depth.

For `([)]` we had `([` open when `)` arrived. The last open bracket was `[`, not `(`. We stopped right there: `NO`.

Observations:

- A closer is always compared with the **most recent** open bracket. Never with an older one.
- When a closer matches, that bracket leaves the list, and the one before it becomes the most recent again.
- The answer is `NO` in exactly 3 cases: a closer meets the wrong kind, a closer meets an empty list, or the list is not empty at the end.
- The depth is the largest size of the list during the walk.

### Brute force

Let's first write something we are sure is correct, without any container. Look at the string as text. A pair like `()`, `[]` or `{}` with nothing between its 2 characters is always a real pair, so we can remove it. Remove **all** such pairs at the same time, and repeat.

```
rounds = 0
while the string has "()", "[]" or "{}" somewhere:
    remove every such pair at once
    rounds += 1
balanced if the string is now empty; the depth is rounds
```

Try it on `{[()()]}`. Round 1 removes both `()`, leaving `{[]}`. Round 2 removes `[]`, leaving `{}`. Round 3 removes `{}`, leaving nothing. So it is balanced, with 3 rounds, and the depth is 3. On `([)]` there is no empty pair at all, so nothing is removed and the answer is `NO`.

Why is the number of rounds the depth? Picture every pair as a box, and the pairs inside it as smaller boxes. Each round removes exactly the boxes that have nothing inside. A box at nesting level `d` from the inside needs `d` rounds before it is empty and can go. So the outermost, deepest-nested box goes in round number "depth".

This brute force is easy to believe, and it is a fine checker for small tests. But it is slow. Each round walks the whole string. A string like `(((...)))` that is 10^5 deep needs 10^5 rounds over a string of 2 · 10^5 characters. That is about 2 · 10^10 steps.

Before we build the real solution, here is a shortcut many people try. Forget the order and just count. Keep 3 counters, 1 per kind. An opener adds 1 to its counter, a closer takes 1 away. If a counter ever goes below 0, say `NO`. At the end all 3 counters must be 0. For the depth, keep a 4th counter of all open brackets and remember its largest value.

Try it on `([)]`. `(` makes round = 1. `[` makes square = 1. `)` makes round = 0. `]` makes square = 0. No counter went below 0, and all are 0 at the end, so it prints `YES 2`. **But this gives the wrong answer!** The pairs cross, so the right answer is `NO`. Counters remember **how many** brackets are open, but not **in which order** they were opened. The order is exactly what "pairs never cross" is about.

> **Note:** With only 1 kind of bracket, the counter idea is correct, because there is no order to get wrong. With 2 or more kinds it fails. If an interviewer adds a 2nd kind of bracket to a "count the brackets" question, they want a stack.

### Optimal

Our hands kept a list of open brackets, looked only at its last element, added at the end and removed from the end. A container that only works at 1 end, last in and first out, is a **stack**. Here is the plan:

```
stack = empty, depth = 0
for each character c:
    if c is an opener: push c; depth = max(depth, size of stack)
    else if the stack is not empty and its top is the partner of c: pop
    else: answer NO, stop
answer YES depth if the stack is empty, else NO
```

Why is this correct? We keep 1 rule true after every character: "the stack holds exactly the openers that are still waiting for a partner, oldest at the bottom and newest on top". At the start the stack is empty, so the rule holds. An opener is a new waiting bracket, and it is the newest, so pushing it keeps the rule. A closer must close the newest waiting opener, because closing an older one would make 2 pairs cross. The newest waiting opener is the top. So if the top is the right kind, we pop it, and the rule holds again. If the stack is empty or the top is the wrong kind, no valid pairing exists, and `NO` is the right answer. When the string ends, it is balanced exactly when nothing is waiting, that is, when the stack is empty. The stack size is the number of open brackets at that moment, so the depth is the largest size we saw.

Every character causes at most 1 push or 1 pop, and both are O(1). So 1 string of length `n` costs O(n), and all strings together cost O(5 · 10^5).

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `stack<char>`.** The 3 calls we need are `push(c)`, `top()` and `pop()`. 2 details matter.

1. `pop()` returns `void`. It removes the top but does not give it back. If you need the value, read `top()` first and then call `pop()`. A line like `char x = st.pop();` does not even compile.
2. `top()` and `pop()` on an empty stack are **undefined behaviour**. The program may crash, may print garbage, or may seem to work on your machine and fail on the judge. That is why the check is written `!st.empty() && st.top() == want`: the `&&` stops before `top()` when the stack is empty.

> **Note:** In C++, always check `empty()` before `top()` or `pop()`. Undefined behaviour does not reliably crash, so a missing check can hide during your own testing and then fail on 1 hidden test.

For the depth we use `depth = max(depth, st.size())`. `size()` returns a `size_t`, so `depth` is a `size_t` too; mixing it with an `int` in `max` would not compile.

**Java: `ArrayDeque<Character>`.** Java has an old class `java.util.Stack`, and many tutorials still use it. Avoid it. It extends `Vector`, so every call is synchronized and slower, and it allows access in the middle of the stack, which a stack should not offer. The Java documentation itself says to use `Deque` instead, and `ArrayDeque` is the fast array-based one. Its stack calls are `push(c)`, `peek()` and `pop()`, and they all work at the front of the deque.

The empty case is different in Java, and the difference matters:

- `pop()` on an empty `ArrayDeque` **throws** `NoSuchElementException`. The program stops with a runtime error.
- `peek()` on an empty `ArrayDeque` returns `null`. If you then compare it with a `char`, Java unboxes `null` and throws `NullPointerException`.
- `poll()` also returns `null` on empty instead of throwing.

So the Java reference checks `!st.isEmpty() && st.peek() == want` before it calls `pop()`. One of our wrong solutions skips that check and calls `pop()` at every closer. On `)(` it crashes at the very 1st character.

There is 1 more Java detail. `st.peek()` returns a `Character` object, and `want` is a plain `char`. Comparing a `Character` with a `char` unboxes the object, so `==` compares the 2 characters. If both sides were `Character` objects, `==` would compare object identity instead. It happens to work for these 6 characters, because Java caches small `Character` values, but that is luck. Keep one side a plain `char`, or use `equals`.

`ArrayDeque` also rejects `null`: `push(null)` throws. That never happens here, because we only push real characters, but it is why `peek()` can use `null` to mean "empty".

**Python: a `list`.** `st.append(c)` pushes, `st.pop()` pops, and `st[-1]` is the top. `pop()` on an empty list raises `IndexError`, and `st[-1]` on an empty list does too. The reference checks `st and st[-1] == PAIR[c]`, and `and` stops early when `st` is empty.

**JavaScript: an array.** `push` and `pop` work at the end. Here `pop()` on an empty array does not fail at all: it quietly returns `undefined`. That sounds friendly, but it hides mistakes, so the reference checks `st.length > 0` first.

**C: an array and an index.** C has no stack type. A `char` array of size 2 · 10^5 and an integer `top` are enough: `st[top++] = c` pushes, `top--` pops, and `top == 0` means empty.

There is one more trap, and it is quieter. Suppose the code matches every closer correctly, and prints `YES` as soon as the loop finishes without a `NO`. Try `((`. Both characters are openers, so the loop pushes 2 times and never finds a problem. The program prints `YES 2`. The right answer is `NO`, because 2 openers are still waiting. The check "the stack is empty at the end" is not optional.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is every opener pushed, and is the depth updated right after the push?
- Does a closer check that the stack is **not empty** before it looks at the top?
- Does a closer compare the top with its own partner kind, not just "any opener"?
- After a mismatch, does the program stop this string and print `NO`?
- After the loop, does `YES` need both "no mismatch" **and** "the stack is empty"?
- Is the stack empty again before the next string starts?
- Is every answer added to 1 output buffer that is printed once?

[[code-tabs]]

The C++ and Java code have the same loop. For each character, an opener is pushed and the depth is updated. A closer works out its partner kind, `want`, with a small chain of `?:`, and then either pops or sets `ok = false` and breaks out of the loop. After the loop, `ok` and an empty stack together mean `YES`. In C++ the strings are read with `cin >> s`, which is fast after `ios::sync_with_stdio(false)`, and the answers go into 1 `string`. In Java a `BufferedReader` reads 1 string per line, a single `ArrayDeque` is cleared before each string, and a `StringBuilder` collects the output for 1 `print`. The Python version uses a list as the stack and a dict `PAIR` from each closer to its opener.

## Testing / Reflection

Let's run the code on a small input with 2 strings, `([]{})` and `(]`, and watch the stack after every step.

[[visual:bracket-dry-run]]

String 1 starts with `(`, which is pushed: 1 bracket is open. `[` is pushed: 2 are open, so the depth becomes 2. `]` matches `[` on top, so `[` is popped and 1 bracket is open. `{` is pushed: 2 open again, and the depth stays 2. `}` matches `{` and pops it. `)` matches `(` and pops it. The stack is empty, so the 1st line is `YES 2`. String 2 starts with `(`, which is pushed. Then `]` arrives, but the top is `(`, so we stop and print `NO`.

**Time complexity:** O(n) for a string of length `n`, so O(5 · 10^5) over the whole input. Every character does at most 1 push or 1 pop, and each of those is O(1).

**Space complexity:** O(n) for the stack in the worst case, when a string opens 10^5 brackets before it closes any.

Interesting observations:

- **The most recent open bracket is the only one that matters.** That is the LIFO rule, and a stack is the container that serves it.
- **Counting is enough for 1 kind and wrong for 2 or more.** The order of different kinds is the information that counters lose.
- **The depth is just the largest stack size.** We get it for free while we check balance.
- **The empty stack is a real case, not an error in our program.** A closer on an empty stack is a property of the input, so the code must handle it, not crash.

How we tested it:

- The brute force, which removes empty pairs in rounds, checked every small test, both the `YES`/`NO` and the depth.
- Tests with crossing pairs, like `([)]` and long balanced strings with 2 closers swapped, catch the counters.
- Tests with a closer at the start, or a closer right after the stack becomes empty in the middle, catch a Java `pop()` without the check.
- Tests that leave 1 to 3 openers at the end catch the missing final check.
- A string nested 10^5 deep checks the largest depth and the largest stack.

Common mistakes:

- Counting brackets instead of using a stack.
- Calling `top()` or `pop()` on an empty C++ stack.
- Calling `pop()` on an empty `ArrayDeque` in Java, or comparing a `null` from `peek()` with a `char`.
- Writing `char x = st.pop();` in C++, where `pop()` returns `void`.
- Forgetting to check that the stack is empty at the end.
- Using `java.util.Stack` out of habit.
- Counting the number of pairs, not the largest number open at once, as the depth.

Related problems in this chapter: `undo-typing-stack` (a stack of actions that can be undone) and `recent-calls-deque` (the other end of the story: a queue that removes from the front).

Interview follow-ups:

- **What if only round brackets appear?** Then 1 counter is enough: add 1 for `(`, take 1 for `)`, say `NO` if it goes below 0 and check that it ends at 0. The depth is its largest value. This is the same stack, but we only need its size, since every element is the same.
- **What if we must print the position of the first mistake?** Keep the index of each opener on the stack, not just its character. A closer that fails gives its own position. If the string ends with openers left, the first mistake is the opener at the **bottom** of the stack, because it is the oldest one that never closed.
- **What if angle brackets `<>` are added too?** Add `<` to the openers and the pair `>` → `<` to the partner table. The stack does not change at all, which shows why a table of partners is nicer than a long `if` chain.
- **What if the string is a stream too long to keep?** The stack still works, because it only stores the open brackets, never the whole string.

**Revision card:** to check brackets of several kinds, push every opener on a stack (C++ `stack<char>`, Java `ArrayDeque<Character>`). A closer needs a non-empty stack with its partner on top, and then pops it. At the end the stack must be empty. The depth is the largest stack size. Check `empty()` before `top()` and `pop()` in C++, check `isEmpty()` before `pop()` in Java, and avoid `java.util.Stack`.

**A closer always answers the newest open bracket, so keep the open brackets on a stack and check it is empty before you look and when you finish.**
