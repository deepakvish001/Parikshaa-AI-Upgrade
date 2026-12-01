## Problem

**A row of `n` clay lumps is given. Again and again, the leftmost pair of neighbouring lumps with equal weight is kneaded into one lump of double the weight, in the same place. Print the row that is left when no two neighbours are equal.**

```text
Input              Output
7                  3
2 2 4 3 3 6 1      8 12 1
```

`2 2` becomes `4`, and that `4` now sits next to the old `4`, so they become `8`. Then `3 3` becomes `6`, which meets the old `6` and becomes `12`. The `1` has no equal neighbour. Three lumps are left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem, so the topic is hidden. The statement describes a process, "repeat this step until nothing changes". When a ladder problem gives you a process, first ask: "is the literal process fast enough?" If not, look for a structure that does the same steps without searching for them. Here that structure is a **stack**.

Let's break the statement into its **key parts**:

- The lumps are in a **row**, and only **neighbours** can be kneaded.
- Two neighbours are kneaded only if their weights are **equal**.
- The new lump weighs **double** and takes the **same place**, so it can now be equal to its own neighbours. This is a **chain**: one kneading can cause the next.
- When several equal pairs exist, the **leftmost** one goes first. The order changes the result: `3 3 3` gives `6 3`, not `3 6`.
- We print the number of lumps left and their weights.
- Up to `200000` lumps, weights up to `10^6`, and kneaded weights can pass `2^31`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<long long> kneadAll(const vector<long long>& w);  // the final row, left to right
```

### Questions about the input

- Can `n` be 1? **Yes.** Nothing can be kneaded; print the one lump.
- Can weights be any number, not only powers of two? **Yes.** `3 3` becomes `6`, and `6 6` becomes `12`.
- Are equal lumps that are not neighbours kneaded? **No.** In `5 7 5` the two `5`s never meet, because the `7` stays between them.

### Questions about the output

- Can the row end empty? **No.** Kneading turns two lumps into one, so at least one lump is always left.
- How big can a weight get? `200000` lumps of `10^6` grams can knead into lumps of `2^k · 10^6` grams. With `2^17 = 131072` lumps in a row that is about `1.3 · 10^11`. That needs **64 bits**.

### Questions about the speed

- How many kneadings can happen? At most `n - 1`, because each one removes a lump.
- What does one literal step cost? Finding the leftmost equal pair means scanning from the left, up to `n` lumps. Removing a lump from the middle of an array also moves up to `n` values.
- So the literal process can cost about `n · n`. With `n = 200000` and a bad row, that is about `10^10` steps: **too slow**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 2 2 4 3 3 6 1   ->  8 12 1
```

**Why this example?** It is the first sample. It has two chains: `2 2` makes a `4` that meets the next `4`, and `3 3` makes a `6` that meets the next `6`. Both chains here run to the **right**: the new lump meets the lump that comes in next. The third example below shows a chain that runs to the left.

```text
w = 3 3 3 5 5 10   ->  6 3 20
```

**Why this example?** It is the second sample, and it shows why "leftmost" matters. In `3 3 3` both pairs are equal. The leftmost pair is kneaded, giving `6 3`. The right pair would have given `3 6`. The second part, `5 5 10`, is a chain again: `10` meets `10` and becomes `20`.

```text
w = 8 4 2 1 1   ->  16
```

**Why this example?** Here the chain runs **backwards**. `1 1` becomes `2`, which meets the `2` on its left, then `4`, then `8`, and the whole row becomes one lump of `16`. A kneading can wake up equal pairs far to the left of where it happened. Any solution must handle that.

### Which tool, and why

The clue is "repeat until nothing changes" together with "the leftmost pair". A process like this is often a **stack** in disguise: the part of the row we have already settled is a stack, and the only place where something new can happen is at its top. This is the same tool as the bracket matching and the colliding carts of S5. The reason it is fast is **amortized analysis**: each lump is pushed once and popped at most once, so the total work is O(n), even though one push can trigger a long chain.

### Brute force

The literal process:

```text
loop:
    find the smallest i with row[i] == row[i + 1]
    if there is none: stop
    row[i] = 2 * row[i]; remove row[i + 1]
```

It is right, because it is the statement word for word. It is our `brute.py`. But each round costs a scan from the left and a removal from the middle. On a row like `odd odd odd ... odd 2 2 2 ... 2` (100000 small odd lumps with no equal neighbours, then 100000 lumps of `2`), every round must scan past the whole odd part before it reaches the first pair of `2`s, and there are about 100000 rounds. That is about `10^10` steps. In C++ it takes several seconds, and our anti tests catch it.

### Optimal

**Step 1: the left part settles.** Look at the row at any moment of the literal process, and let `i` be the position of the leftmost equal pair. Everything to the left of `i` has no equal neighbours. Now here is the key question: can that left part ever change again?

It can, but only from its **right end**. A kneading at position `i` makes a new lump at `i`. If it equals the lump at `i - 1`, that becomes the new leftmost pair. Nothing deeper inside the left part can change, because its lumps and their neighbours stay the same.

**Step 2: walk from the left.** So let's build the row from left to right and keep the **settled part** in a stack `st`, with the rule: `st` never has two equal neighbours.

- Take the next lump `x` and push it on `st`.
- Now the only place where two neighbours can be equal is the **top two** of the stack. If they are equal, pop one and double the other. The new top may again equal the lump below it, so repeat while the top two are equal.
- When the top two differ, `st` is again free of equal neighbours. Move to the next lump.

```text
st = []
for x in w:
    push x
    while top two are equal:
        pop one, double the other
```

**Step 3: this is exactly the leftmost rule.** Why does the stack do the same kneadings, in the same order, as the statement? At any moment of the stack process, the full row is `st` followed by the lumps not read yet. `st` has no equal neighbours inside. So the leftmost equal pair of the full row is:

- the top two of `st`, if they are equal (this happens only right after a push or a kneading), or
- somewhere further right, among the lumps not read yet, or between the top of `st` and the next lump.

In the first case the stack kneads exactly that pair. In the second case the stack reads the next lump, which only moves the boundary to the right without kneading anything; the first equal pair to the right of the boundary will become "the top two" exactly when its right lump is pushed, and everything before it stays untouched until then. So the stack kneads the same pairs as the leftmost rule, in the same order. The final rows are the same.

We also checked this claim against the brute force on hundreds of random small rows before writing the editorial. That is a good habit for any "the structure does the same as the process" argument.

**Step 4: why it is fast.** One push can cause a long chain of kneadings, so a single step can be slow. But count the whole run instead: every lump is pushed **once**, and every kneading pops **one** lump that will never come back. So the number of kneadings over the whole run is less than `n`, and the total work is O(n). This is the amortized argument from S5: a while loop inside a for loop is not automatically O(n^2).

Here is the stack on the first sample:

```text
x = 2: st = 2
x = 2: st = 2 2 -> knead -> 4
x = 4: st = 4 4 -> knead -> 8
x = 3: st = 8 3
x = 3: st = 8 3 3 -> knead -> 8 6
x = 6: st = 8 6 6 -> knead -> 8 12
x = 1: st = 8 12 1
```

Seven pushes and four kneadings. The answer is `3` lumps: `8 12 1`.

### The second sample on the stack

The second sample checks the leftmost rule, so let's run it too:

```text
x = 3: st = 3
x = 3: st = 3 3 -> knead -> 6
x = 3: st = 6 3            (6 and 3 differ: stop)
x = 5: st = 6 3 5
x = 5: st = 6 3 5 5 -> knead -> 6 3 10
x = 10: st = 6 3 10 10 -> knead -> 6 3 20
```

The first two `3`s are kneaded **before** the third `3` is even read. That is exactly the leftmost rule: at the moment the second `3` is pushed, the leftmost equal pair of the whole row `3 3 3 5 5 10` is the first two `3`s. The stack never gets a chance to knead the second and third `3`s, because by then the second `3` is gone. So the stack gives `6 3 20`, the expected output.

### The invariant, said once more

Many stack problems are proved with one sentence that stays true after every step. Here it is:

**After each lump is fully processed, `st` has no two equal neighbours, and `st` is exactly the row the literal process would have produced from the lumps read so far.**

- At the start, `st` is empty, so both parts are true.
- A push can break the first part only at the top two.
- The `while` loop repairs it, kneading only the top two, which are the leftmost equal pair of the current row.
- When the loop stops, the first part is true again, and every kneading done was the one the statement asks for.

When all lumps are read, the invariant says `st` is the final row. A proof in this shape, "true at the start, kept by every step", is worth practising, because interviewers often ask "why is the stack correct?".

### Wrong turns

**Wrong turn 1: knead once and move on.** A shorter loop is "if the new lump equals the top, double the top; otherwise push". On `8 4 4` this gives `8 8`: the doubled `8` is never compared with the `8` below it. The chain is the whole point of the problem; it needs a `while`, not an `if`.

**Wrong turn 2: the right end.** "Kneading is symmetric, so I can go from the right." It is not symmetric, because the statement fixes the **leftmost** pair. Going from the right kneads the **rightmost** pair first. On `3 3 3` it gives `3 6`. The lesson: when a statement gives an order, check it with a three-element example before choosing a direction.

**Wrong turn 3: `int` weights.** 4096 lumps of `10^6` grams in a row knead into one lump of about `4.1 · 10^9` grams. That is above `2^31 - 1 = 2147483647`. In Java an `int` silently wraps round, and the printed weight is wrong.

**Wrong turn 4: delete from the middle.** Even with a smart scan that continues from the place of the last kneading, removing a lump from the middle of an array (`vector::erase`, `list.pop(i)`) moves every lump after it. With many kneadings near the front of a long row, that is again O(n^2). The stack never deletes from the middle: it only pushes and pops at the top.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every lump pushed first, before any comparison? Yes.
- Is the check a `while`, so chains continue? Yes.
- Does the loop check that the stack has at least two lumps? Yes, `len(st) >= 2`.
- Are weights 64-bit? Yes.
- Is the output first the count and then the row? Yes.

A few notes on the languages:

- **C++**: a `vector<long long>` used as a stack (`push_back`, `back`, `pop_back`). Build the output in one `string` for speed.
- **Java**: a `long[]` array with a `size` index is the fastest stack. Print with a `StringBuilder`.
- **Python**: a list with `append` and `pop`. `st[-1]` and `st[-2]` are the top two.
- **C**: a `long long` array with an index, `%lld` for printing.
- **JavaScript**: weights stay below about `1.3 · 10^11`, far under `2^53`, so plain numbers are exact.

[[code-tabs]]

The whole solution is one `for` loop with one `while` loop inside. The proof is longer than the code, and that is normal for stack simulations.

## Testing / Reflection

Let's watch the code on the first sample. Each lump is pushed on the right end of the settled row, and equal top pairs are kneaded until the top two differ.

[[visual:clay-lumps-dry-run]]

### What is the time complexity?

Every lump is pushed once. Every kneading pops one lump, and a popped lump is gone for good, so there are at most `n - 1` kneadings in the whole run. Each push and each kneading is O(1). The **time complexity** is O(n). For `n = 200000` that is a few hundred thousand stack operations, against about `10^10` for the literal process on a bad row.

### What is the space complexity?

O(n) for the stack, which holds at most `n` lumps.

### A longer chain, by hand

Try `1 1 2 4 8` and `8 4 2 1 1`. They are mirror images, but the chains look very different on the stack:

```text
1 1 2 4 8:
x = 1: st = 1
x = 1: st = 1 1 -> 2
x = 2: st = 2 2 -> 4
x = 4: st = 4 4 -> 8
x = 8: st = 8 8 -> 16

8 4 2 1 1:
x = 8: st = 8
x = 4: st = 8 4
x = 2: st = 8 4 2
x = 1: st = 8 4 2 1
x = 1: st = 8 4 2 1 1 -> 8 4 2 2 -> 8 4 4 -> 8 8 -> 16
```

In the first row every push kneads at once, one step each. In the second row nothing happens for four pushes, and then one push triggers four kneadings in a row. Both end with `16`. This is amortized analysis made visible: the second row pays all its kneadings at the end, but the total is still at most `n - 1`.

### Reading the code once more

Three small choices in the code deserve a look.

The loop condition `len(st) >= 2 and st[-1] == st[-2]` checks the length **first**. In Python a list of one element has no `st[-2]`, and in C++ `st[st.size() - 2]` with a size of 1 reads outside the vector. The order of the two tests keeps the code safe.

The kneading writes `top * 2` into the lump **below** the old top, after popping. You could also pop twice and push the double. Both are right; the version in the code does one pop instead of two and one write instead of one push.

The output is built in one piece. With up to `200000` numbers, printing them one by one with `endl` in C++ or `System.out.println` in Java can be slow, because each call flushes the output. A `string` or a `StringBuilder` avoids that.

### Why the slow idea is really slow

Let's count the literal process on the anti row `odd odd ... odd 2 2 ... 2`, with 100000 lumps of each kind. The odd part never changes, because no kneaded lump of 2s (always a power of two, so even) can equal an odd lump. The 2s knead among themselves about 100000 times in total. Before each kneading, the scan walks past the 100000 odd lumps, because the leftmost equal pair is always in the 2s. So the scans alone cost about `100000 · 100000 = 10^10` compares. Our C++ version of this needs about 4 seconds on this row, against a limit of 1 second. The stack does about 200000 pushes and 100000 kneadings: well under a millisecond of work per thousand lumps.

### Interesting observations

- The final row never has two equal neighbours. That is just the stopping rule, but it is also the stack's invariant at every step, which is why the stack works.
- The total weight never changes: kneading `x` and `x` into `2x` keeps the sum. So the sum of the output always equals the sum of the input. That is a free check.
- With only powers of two, the process is like adding numbers in binary, one bit at a time, but only between neighbours.
- The answer depends on the order: `3 3 3` and the same lumps with a different rule give different rows. A problem that does not fix the order would have several possible answers.
- The stack is also a quick way to see that the process always stops: every kneading removes a lump, so there are fewer than `n` of them.

### A rule where the stack would fail

It helps to see when this trick does **not** work, so you do not use it blindly. Suppose the rule were "knead the pair of equal neighbours with the **largest** weight first", not the leftmost. Take `2 2 4 4`. The largest equal pair is `4 4`, which becomes `8`, giving `2 2 8`, and then `2 2` gives `4 8`. The leftmost rule, and the stack, give `4 4 4` and then `8 4`. The rows differ. Under the largest-first rule, a pair on the right can be chosen **before** a pair on its left, so the left part is never "settled", and the stack proof breaks. The safe test for any new rule is the brute force: write the literal process and compare on thousands of random rows. (Curiously, a "smallest first" rule matches the leftmost rule on every small row we tried, but a test is not a proof, so it would need its own argument.)

### Quick checks on any answer

- **Sum check.** The sum of the printed weights must equal the sum of the input weights.
- **No equal neighbours.** The printed row must have no two equal neighbours.
- **Count check.** The number of lumps left is at least 1 and at most `n`.
- **Small rows.** Compare with the brute force on all rows of length up to 6 with weights from 1 to 4. There are only a few thousand of them.

### How our anti tests are built

- **Odd row, then 2s**: 100000 small odd lumps with no equal neighbours, then 100000 lumps of `2`. Every kneading of the literal process starts its scan at the left end and walks past the whole odd part. About `10^10` steps: TLE.
- **2s, then odd row**: the kneadings happen at the front, and erasing from the middle of a vector moves the long odd part every time.
- **All `10^6`**: everything kneads into large powers of two times `10^6`, far above `2^31`. This breaks `int` weights.
- **Many small weights** (1 to 3): thousands of short chains in both directions, against the "knead once" bug.

### How to test your own code

Write the brute force in 8 lines, exactly like the statement. Then compare it with your stack on every row of length 1 to 6 with weights from 1 to 4. If both agree, add the sum check to your big tests: it catches an overflow at once, because a wrapped weight changes the sum.

### Common mistakes

Most of these come from reading the process too quickly.

- An `if` instead of a `while`: no chains.
- Running from the right: the wrong pair goes first.
- `int` weights.
- Rescanning the whole row, or erasing from the middle of an array: right, but too slow.
- Kneading equal lumps that are not neighbours.
- Printing only the count, or the row without the count.

### Edge cases our tests check

One lump, two equal lumps, two different lumps, `3 3 3` (the leftmost rule), four and six equal lumps, chains to the right and back to the left, a row with no equal neighbours, two chains in one row, a kneaded lump that meets an equal lump on its right, a long stair `1 1 2 4 8 ...`, rows that end as one huge lump, and the two anti rows against the literal process.

### Where this shows up for real

Merging equal neighbours shows up in games that slide tiles together, in memory systems that join two free blocks of the same size into one bigger block, and in any log or list that compresses repeated neighbours. The common lesson is that a "keep merging until stable" process can often run in one left-to-right pass with a stack, as long as a merge can only affect the most recent items.

### Interview follow-ups

- "Knead the **rightmost** pair first." Run the same stack from the right end and reverse the result.
- "Knead three equal neighbours into one lump of triple weight." Keep `(weight, count)` on the stack: push and merge equal weights into the count, and when the count reaches 3, pop and push the tripled weight.
- "Also print how many kneadings happened." Count them in the `while` loop. It is always `n - k`, the lumps that disappeared.
- "Lumps arrive one at a time, and after each one print the row length." The stack already processes lumps one at a time; print `len(st)` after each push.
- "Two lumps knead when their weights differ by at most `d`." Now the result depends on more than the top two, and even the order of kneadings can change the merged weights. The stack idea needs a fresh proof before you trust it.

**Reflection: a "repeat until stable" process with a leftmost rule often settles from left to right. The settled part is a stack, every change happens at its top, and counting each lump once in and once out shows the whole run is O(n).**
