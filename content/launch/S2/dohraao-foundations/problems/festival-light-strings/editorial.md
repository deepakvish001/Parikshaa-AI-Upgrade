## Problem

**Each string is a row of bulbs `R`, `G`, `B`. Remove the fewest bulbs so that no two neighbours have the same colour, and print how many were removed and the string that is left.**

```text
Input          Output
2              1 RGB
RRGB           2 G
GGG
```

`RRGB` has two red bulbs side by side, so one of them goes: 1 removal, `RGB` is left. In `GGG` all three are green, so two must go and `G` is left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. This is step one.

> **Note:** This is a revision problem, so the statement does not name the tool. "Neighbours with the same colour" is the clue: it talks about **runs**, blocks of equal letters next to each other, which we met with run-length encoding in the strings chapters.

Let's break the statement into its **key parts**:

- We get `t` **separate** strings. Each one gets **its own line**.
- Pretty means: **no two neighbours are equal**.
- Removing a bulb makes its two sides **neighbours**. The others keep their **order**.
- We print **two things**: the number of removals, and the string that is left.
- The smallest number of removals is asked, so we must not remove more than needed.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each test: read the string s
    //     walk s and decide for every bulb: keep or remove
    //     print the count of removed bulbs, a space, the kept bulbs
    return 0;
}
```

### Questions about the input

- How many strings? **Up to `10^4`.**
- How long? **1 to `10^5` bulbs**, and all strings together have at most `5·10^5`.
- Which letters? **Only `R`, `G`, `B`**, written without spaces.

### Questions about the output

- Can the answer be 0? **Yes**, when the string is already pretty.
- Can the string left be empty? **No**. One bulb is always pretty, so at least one stays.

> **Note:** "Can the left string be empty?" is worth asking even when you think the answer is no. Here the answer tells us there is no special empty case to print.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
RRGB  ->  1 RGB
```

**Why this example?** One pair of equal neighbours at the start. It is the smallest real case.

```text
GGG  ->  2 G
```

**Why this example?** A single run of three. It shows that a run of length 3 costs **2** removals, not 1 and not 3.

```text
RGBBB  ->  2 RGB
```

**Why this example?** The run is at the **end** of the string. Loops that look at "the next bulb" often forget the last one.

Some observations:

- Cut the string into **runs**: `RRGB` is `RR`, `G`, `B`. Inside a run every pair of neighbours is equal; between two runs the colours differ.
- A run of length `L` must keep **exactly one** bulb. If two of its bulbs stayed, they would become neighbours with the same colour. So it costs `L - 1` removals.
- Removing bulbs inside a run never makes two different runs touch with the same colour, because runs next to each other already have different colours.
- So the answer is **the sum of `L - 1` over all runs**, and the string left has **one bulb per run**.

### Brute force

The most direct plan copies the story: while some pair of neighbours is equal, remove the second bulb of the first such pair and count it.

```python
changed = True
while changed:
    changed = False
    for i in range(len(s) - 1):
        if s[i] == s[i + 1]:
            s = s[:i + 1] + s[i + 2:]
            removed += 1
            changed = True
            break
```

It is correct, but each removal builds a new string and starts the search again. For `10^5` equal bulbs that is about `10^10` steps.

### Optimal

The observations give a single walk. A bulb is the **first of its run** when it is bulb 0 or its colour differs from the bulb before it. Keep those; every other bulb is removed.

```python
def make_pretty(s):
    removed = 0
    kept = []
    for i in range(len(s)):
        if i > 0 and s[i] == s[i - 1]:
            removed += 1
        else:
            kept.append(s[i])
    return removed, "".join(kept)
```

Let's run it by hand on `RRGB`, from index 0:

- `i = 0`, `R`: the first bulb starts a run. Keep it. Kept `R`.
- `i = 1`, `R`: same as `s[0]`. Remove it. Removed 1.
- `i = 2`, `G`: differs from `s[1] = R`. Keep it. Kept `RG`.
- `i = 3`, `B`: differs from `s[2] = G`. Keep it. Kept `RGB`.

We print `1 RGB`. Notice that we compare with the bulb **before**, `s[i - 1]`, so the last bulb is handled like any other.

A wrong turn worth seeing: it feels natural to count **runs**, because runs are what we found. But `RRGB` has 3 runs and needs only 1 removal. **Lesson: say exactly what is counted. Here it is extra bulbs, `L - 1` per run, not runs.**

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does bulb 0 always stay? Yes, the `i > 0` check keeps it.
- Is the last bulb looked at? Yes, the loop goes to `len(s) - 1` and compares backwards.
- Do `removed` and the kept string start fresh for **every** test? Yes, both are made inside the per-test call.
- Is `removed + len(kept)` equal to `len(s)`? It must be, and it is a free check.
- In Java the kept string is a `StringBuilder`, so adding a bulb is cheap.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample, bulb by bulb.

[[visual:festival-light-strings-dry-run]]

### What is the time complexity?

Each bulb is looked at once and compared with one neighbour, so a string costs `O(n)`. The time complexity is `O(total length)`, at most `5·10^5` steps.

### What is the space complexity?

`O(n)` for the kept string of one test.

### Interesting observations

- The pretty string is the run-length encoding **without the counts**, and the number of removals is the sum of `count - 1`.
- The answer does not depend on **which** bulb of a run we keep. Any choice leaves the same string.

### Common mistakes

- Printing the number of runs instead of the extra bulbs.
- Comparing with `s[i + 1]` and stopping before the last bulb, so it is never kept.
- Keeping the count outside the test loop and never setting it back to 0.
- In Java, building the kept string with `+` in a loop, which is slow for long strings.

> **Note:** "Forgot to reset between tests" is the most common line in a mistake diary for many-test problems. Make every per-test value inside the per-test code, and the bug cannot happen.

### Edge cases our tests check

A single bulb, strings that are already pretty, strings of one colour, a run at the very end, long runs of up to `10^5` bulbs, many short tests, and the total length at its limit.

### Interview follow-ups

- "Remove the fewest bulbs so that no **three** in a row are equal." Each run keeps `min(L, 2)` bulbs.
- "Make it pretty by **recolouring** instead of removing." Then a run of `L` needs `L / 2` changes (whole-number division).

**Reflection links a new idea to an old one: this is run-length encoding from the strings chapter, keeping one letter per run and counting the rest.**
