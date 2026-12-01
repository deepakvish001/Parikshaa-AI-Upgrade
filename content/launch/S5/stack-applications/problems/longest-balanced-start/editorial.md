## Problem

**A string has four kinds of brackets: `()`, `[]`, `{}` and `<>`. Find the length of its longest prefix that is balanced.**

```text
Input        Output
2            4
([]){<}>     0
))
```

In `([]){<}>` the first 4 characters `([])` are balanced. Then in `{<}` two brackets open and the third closes the wrong one. In `))` the very first character is a closer with nothing open, so only the empty prefix is balanced.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the important ones are: "does the empty prefix count?" (yes, so the answer is never below 0), "what if the whole string is balanced?" (the answer is its length), and "can the nesting be very deep?" (yes, so no recursion).

Let's break the statement into its **key parts**:

- There are **four kinds** of brackets. A closer must meet an opener of **its own kind**.
- Pairs must **nest**, never cross. `([)]` has the right number of each kind, but it is not balanced.
- We look at **prefixes** only: the first `L` characters for some `L`.
- A prefix is balanced only if it is **complete**: every opener in it is also closed in it.
- We want the **longest** such prefix.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int longestBalancedPrefix(const string& s) {
    // read s from the left with a stack of open brackets
    // remember the last place where everything was closed
    // stop at the first mistake
}
```

We don't know every line yet. But we know it reads one string, returns one length, and that a stack of openers will sit in the middle of it.

### Questions about the input

- Which characters can appear? **Only** the eight bracket characters.
- Can a string start with a closer? **Yes.** Then the answer is 0.
- How long can one string be? **Up to `5 · 10^5`**, and the total of all strings too.
- Can the nesting be deep? **Yes**, `2.5 · 10^5` openers in a row and then their closers.

### Questions about the output

- Is the answer the length or the prefix itself? **The length.**
- Can the answer be odd? **No.** Every balanced string has as many closers as openers, so its length is even.
- Is there always an answer? **Yes.** The empty prefix is balanced, so 0 is always possible.

### What makes a prefix balanced?

Let's say it as a test we can run while reading. Read the prefix with a stack: push openers; for a closer, the top must be the same kind, and then we pop. The prefix is balanced exactly when:

1. no closer in it **failed** (empty stack or wrong kind on top), and
2. the stack is **empty** at the end of it.

This is the normal bracket check from the chapter. The new part of this problem is that we ask the question for **every** prefix at once.

> **Note:** Rule 2 is the one people forget. `(()` never has a failing closer, but one `(` is still open, so it is not balanced. A prefix ends in the middle of the string, so most prefixes leave something open.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
()()()(   ->  6
```

**Why this example?** The stack becomes empty three times: after 2, 4 and 6 characters. Each time the prefix so far is balanced, and the latest one wins. The last `(` stays open, so 7 is not balanced.

```text
]()   ->  0
```

**Why this example?** The first character is a mistake: `]` has nothing open to close. After it, `()` would make the stack empty if we went on. But every non-empty prefix contains the bad `]`, so none is balanced. Any rule that "skips" the bad closer gets 3 here, which is wrong.

```text
([)]   ->  0
```

**Why this example?** Every kind has one opener and one closer, in the right counts. Counting per kind cannot see the problem. Only the **order** shows it: `)` arrives while `[` is the newest open bracket.

We will use the first sample for the hand run: it has a complete balanced part, then a wrong kind, and a second string that fails at once.

Some observations:

- The newest open bracket is the only one a closer may close. That is **LIFO**, so a stack of openers is the right tool.
- If the stack is empty right after the closer at index `i`, and nothing failed so far, the first `i + 1` characters are balanced.
- Once a closer **fails**, every longer prefix contains that closer. Its mistake never goes away, because later characters cannot change what came before. So after the first failure **no longer prefix can be balanced**, and we can stop.
- Since we read from the left and stop at the first failure, the **last** time the stack became empty gives the **longest** balanced prefix.

### Brute force

The most direct idea follows the words of the problem. Try every length `L` from `n` down to 1, run the full bracket check on `s[0 … L-1]`, and return the first `L` that passes. If none passes, return 0.

```python
L = len(s)
while L > 0 and not balanced(s[:L]):
    L -= 1
```

It is correct. But each check reads up to `n` characters, and there can be `n` checks. For a string where the answer is 0, like `(` followed by `499999` more brackets that never close it, that is about `n^2 / 2 ≈ 1.25 · 10^11` steps. Far too slow.

What is wasted? The check for `s[:L]` and the check for `s[:L-1]` read the same first `L - 1` characters and build the same stack. Every check repeats all the work of the shorter one.

### Optimal

Do the check **once**, from the left, and ask the question "is the prefix so far balanced?" after every character. The stack after `i + 1` characters is exactly the stack the brute force would build for `s[:i+1]`, so one pass answers all prefixes.

- An **opener**: push it.
- A **closer**: if the stack is empty, or the top is not its own kind, **stop**. Otherwise pop, and if the stack is now empty, set `best = i + 1`.
- At the end, return `best`.

```python
MATCH = {")": "(", "]": "[", "}": "{", ">": "<"}


def longest_balanced_prefix(s):
    st = []
    best = 0
    for i, c in enumerate(s):
        if c not in MATCH:
            st.append(c)
        else:
            if not st or st[-1] != MATCH[c]:
                break
            st.pop()
            if not st:
                best = i + 1
    return best
```

Let's run the first string `([]){<}>` by hand, from index 0. The stack is drawn bottom to top.

```text
i  c   action                      stack       best
0  (   opener, push                (           0
1  [   opener, push                ( [         0
2  ]   top is [, same kind, pop    (           0
3  )   top is (, same kind, pop    (empty)     4
4  {   opener, push                {           4
5  <   opener, push                { <         4
6  }   top is <, wrong kind, STOP              4
```

The answer is 4. Index 7 is never read, and it does not need to be: the prefix of length 8 contains the bad `}` at index 6.

The second string `))`:

```text
i  c   action                        stack     best
0  )   stack is empty, STOP          (empty)   0
```

The answer is 0.

Now the second sample, `{}<>[(])`:

```text
i  c   action                      stack       best
0  {   push                        {           0
1  }   pop                         (empty)     2
2  <   push                        <           2
3  >   pop                         (empty)     4
4  [   push                        [           4
5  (   push                        [ (         4
6  ]   top is (, wrong kind, STOP              4
```

Here the stack became empty twice, and the later time wins.

#### Why stopping at the first failure is right

Let `j` be the index of the first failing closer. Take any prefix of length `L > j`. It contains the characters `0 … j`. When the check for this prefix reaches index `j`, its stack is the same as ours (the same characters came before), so the same closer fails in that check too. So that prefix is not balanced. Every prefix of length `L ≤ j` was already tested by our pass. Nothing is missed.

#### Three more cases, traced

Let's check the plan on three small strings that each test one part of it. We only write the moments that matter.

```text
<[]>(}      after index 3 the stack is empty: best = 4
            index 4 pushes (, index 5 meets ( with }: STOP     answer 4
```

Here the failure is a **wrong kind**, and the balanced part before it is kept.

```text
<<>>[       after index 3 the stack is empty: best = 4
            index 4 pushes an opener, and the string ends      answer 4
```

Here nothing fails at all. The string simply ends with an opener still waiting. The loop finishes normally, and `best` still holds the last moment the stack was empty. We do not need a separate "is the stack empty at the end?" check, because `best` is only ever set when it **is** empty.

```text
[<>]][]     after index 3 the stack is empty: best = 4
            index 4 is ] with an empty stack: STOP             answer 4
```

Here the failure is a **closer with nothing open**. The `[]` after it would be balanced on its own, but it can never be part of a balanced **prefix**.

So all three ways a bracket string can go wrong (wrong kind, nothing open, openers left at the end) are handled by the same small loop: the first two by `break`, the third by the rule that `best` changes only on an empty stack.

> **Note:** This is a good habit for any stack problem: list every way the input can go wrong, and point at the exact line of your code that handles each one. If you cannot point at a line, you have a bug or a missing case.

### Wrong turns worth seeing

**Counters instead of a stack.** One counter per kind: add 1 for an opener, take 1 away for its closer, fail if it would go below 0, and call the prefix balanced when all four counters are 0. On `([)]` the counters go `(1,0)`, `(1,1)`, `(0,1)`, `(0,0)`: no failure, and all zero at the end, so it answers 4. **Lesson: counters remember how many brackets are open, but not which one is the newest. With more than one kind, only a stack keeps the order.**

**Skipping a bad closer.** "A closer that does not match is just noise: ignore it and go on." Take `]()`. Skipping `]` leaves an empty stack, then `(` is pushed and `)` pops it, the stack is empty again, and the answer comes out as 3. But the prefix `]()` starts with a closer that has nothing open, so it is not balanced; the right answer is 0. The same happens with `{)}<>`: skipping `)` lets `}` close the `{`, and the answer becomes 5 instead of 0. **Lesson: a mistake inside a prefix ruins every longer prefix. Stop at it.**

**Looking at the top before checking for empty.** In C++, `st.back()` or `st.top()` on an empty stack is **undefined behaviour**: the program may crash, or it may read junk and seem to work. In Java, `ArrayDeque.peek()` on an empty deque returns `null`, and `char top = st.peek();` unboxes that `null` and throws `NullPointerException`. The string `))` triggers both. **Lesson: every closer checks `empty()` first, then looks at the top.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a closer check for an **empty** stack **before** it looks at the top? Yes.
- Do we compare the top with the opener of the **same kind**, using one small table or function? Yes.
- Do we **stop** at the first failure, not skip it? Yes.
- Do we set `best = i + 1` only when a pop leaves the stack **empty**? Yes.
- Do we return `best`, which starts at **0**? Yes.
- Do we avoid recursion? Yes. The stack lives in a `vector`, an array or a list, so `2.5 · 10^5` levels of nesting are fine.

In C++ and Java the stack is a plain array of `char` with an index; in Python and JavaScript it is a list. In C the strings are read into one buffer of `5 · 10^5 + 5` characters.

[[code-tabs]]

Notice how short this part is. The real work was in thinking, and in listing the ways a string can fail.

## Testing / Reflection

Let's watch the code on the first sample: the stack fills, empties after 4 characters, fills again, and the wrong kind stops the search.

[[visual:balanced-start-dry-run]]

### What is the time complexity?

Each character is read at most once, and each opener is pushed once and popped at most once. So one string costs `O(n)`. Over all strings the time complexity is `O(N)`, where `N ≤ 5 · 10^5` is the total length.

### What is the space complexity?

The stack can hold every opener of the string, for example `((((…`, so `O(n)` for one string.

### Interesting observations

- The answer is always **even**: a balanced string pairs every opener with one closer.
- The answer is the **last** index where the stack became empty, plus one. Before the first failure, the stack becomes empty exactly at the ends of the balanced "blocks" the string starts with.
- The string can be split as: a run of balanced blocks, then the first point where it goes wrong (a failing closer, or an opener that is never closed). Our answer is the length of that run of blocks.
- With **one** kind of bracket, a single counter would do, because the newest open bracket is always the same kind. The second kind is what makes the stack necessary.

- The stack never needs to hold anything but openers. A closer is never pushed: it either pops its partner or ends the search.
- We could store the **index** of each opener instead of the character, and look the character up in `s`. That costs the same and is useful in follow-ups that ask **where** the unmatched opener is, for example to underline it in an editor.
- The answer does not depend on anything after the first failure. A program that reads the whole string first and then scans it is still correct, but it does work it does not need.

### Common mistakes

- Counters per kind: `([)]` passes.
- Skipping a failing closer instead of stopping.
- Recording `best` after **every** pop instead of only when the stack becomes empty: in `(()` the pop at index 2 would give 3, but the first `(` is still open, so the answer is 0.
- Reading the top of an empty stack: undefined behaviour in C++, `NullPointerException` in Java.
- A recursive checker: deep nesting overflows the call stack.

### How the tests catch each wrong idea

- The **counters** idea fails on crossings: the `cross` tests put a block like `([)]` after some balanced blocks, where the counters keep going and report a longer prefix.
- The **skip** idea fails when balanced text follows a mistake: the `cut` tests put balanced blocks after the fault on purpose, so the stack becomes empty again later and the skipping code records a wrong `best`.
- The **null peek** idea fails on any closer with nothing open, which the second sample already has.
- A **slow** brute force fails on the long strings: one string of `5 · 10^5` characters with the answer near the start would need about `10^11` steps.

### Edge cases our tests check

A single opener, a single closer, the smallest pair `<>`, a crossing `([)]`, a mistake followed by balanced pairs, an opener left at the end, an extra closer after a balanced part, all four kinds nested, nesting `2.5 · 10^5` deep, a fully balanced string of `5 · 10^5` characters, and `10^4` short strings.

### Interview follow-ups

- "Report **why** the string is not balanced." The three ways to fail are the ones in our loop: a closer with an empty stack, a closer with the wrong kind on top, and openers left at the end.
- "Find the longest balanced **substring** anywhere, not just a prefix." That is harder. With one kind, keep a stack of **indices** and push a marker after each failure; with several kinds the same idea works but needs care.
- "Ignore all other characters, like letters and digits." Add one more case: a character that is neither an opener nor a closer is skipped and changes nothing.
- "Answer many questions about the same string: is the prefix of length `L` balanced?" Save, during the one pass, a mark at every index where the stack became empty before the first failure. Then each question is a single lookup, `O(1)`, after `O(n)` work.

**Reflection: the brute force asked the same question about every prefix and rebuilt the same stack each time. Reading once and asking the question after every character turns `n` checks into one, and the proof that we may stop is the simple fact that a mistake inside a prefix stays inside every longer prefix.**
