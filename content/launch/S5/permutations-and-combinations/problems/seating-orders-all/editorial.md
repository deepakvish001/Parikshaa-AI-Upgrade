## Problem

**Print every seating order of `n` different guests on `n` chairs. Fill the chairs from the left, and for each chair try the free guests in list order. Then print how many orders there are.**

```text
Input        Output
2            jai uma
jai uma      uma jai
             2
```

Chair 0 tries jai first. Only uma is left, so she takes chair 1: the first order is `jai uma`. Then jai gets up, uma takes chair 0, and jai sits next to her: `uma jai`. Two guests give 2 orders.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the order of the output before you write anything. "Do you want the orders sorted by name, or in some other order?" Here the answer is neither alphabetical nor free: it is the order that comes out when you try guests in list order. A correct set of orders in a different order is a wrong answer.

Let's break the statement into its **key parts**:

- There are **`n` guests** and **`n` chairs**. Every guest gets **exactly one** chair, so a seating order is an arrangement of all the guests: a **permutation**.
- The guests are **numbered by their position in the list**, from `0`. The names are only what we print.
- The order is fixed: **chair `0` first**, and for each chair the free guests are tried **in list order**.
- So the first order is the **list itself**, and the last order is the **list reversed**.
- The order is **not alphabetical**. If the list is `tej adi ria`, the output starts with `tej`.
- After all the orders, print their **count**. For `n` guests it is `n!`, but we will count the leaves of our recursion, not use a formula.
- `seatAll` must be **recursive**. It uses **one shared list** `cur` and **one shared array** `used`, and it repairs both after each try. That repair is **backtracking**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int seatAll(const vector<string>& names, vector<bool>& used, vector<int>& cur, string& lines) {
    // base case: cur has n guests: write one line, return 1
    // for every guest g in list order: skip if used
    //     seat g (mark, push), recurse, unseat g (pop, unmark)
    // return the number of orders found below this call
}
```

We don't know every line yet. But we know what goes in (the guests already seated, and who is free) and what comes out (lines added, and a count).

### Questions about the input

- Can `n` be 1? **Yes.** Then there is one order: that guest alone.
- How big is `n`? **At most 8.** So at most 8! = 40320 orders.
- Can two names be the same? **No.** Every guest is different, so there are no repeated orders.
- Are the names sorted? **No.** They can come in any order, and that order matters.
- How long is a name? **1 to 4 letters.** With 8 guests, at most 14 letters in all.

> **Note:** The last limit is there only for the size of the output. 40320 lines with 8 names of 4 letters would be about 1.5 MB. With 14 letters in all, each line has at most 22 characters with the spaces and the newline, and the output is about 866 KB.

### Questions about the output

- How many lines? **`n! + 1`**: one per order and one for the count.
- What is on a line? **The names on chairs `0` to `n − 1`**, separated by single spaces.
- Is the order free? **No.** It is the try-in-list-order order.
- Can the count overflow? **No.** It is at most 40320.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, names: om
om
1
```

**Why this example?** It is the smallest case. One chair, one guest, one order. A good recursion handles it with the base case after one step and needs no special code.

```text
n = 2, names: jai uma
jai uma
uma jai
2
```

**Why this example?** It is the first sample. It shows the two moves of the search: seat a guest, and later make the same guest get up so that the next guest can try the same chair.

```text
n = 3, names: tej adi ria
tej adi ria        chair 0 = guest 0
tej ria adi
adi tej ria        chair 0 = guest 1
adi ria tej
ria tej adi        chair 0 = guest 2
ria adi tej
6
```

**Why this example?** It is the second sample. The output is in blocks: all orders with guest `0` on chair 0, then all with guest `1`, then all with guest `2`. Inside each block, the two other guests go in list order again. It also shows that the order is not alphabetical, because `tej` comes before `adi`.

We will use the first sample for the hand run and the dry run: it has every kind of step and stays small enough to keep in your head.

Some observations:

- Chair 0 has `n` choices. Once it is taken, chair 1 has `n − 1` choices, and so on. So there are `n × (n − 1) × ... × 1 = n!` orders.
- Write each order as the list of **positions** of its guests. For `tej adi ria`, the six orders are `0 1 2`, `0 2 1`, `1 0 2`, `1 2 0`, `2 0 1`, `2 1 0`. These are in **dictionary order**. So the asked order is the dictionary order of the position lists.
- The block for "guest `g` on chair 0" is the full list of orders of the **other** guests, each with `g` in front. That is the same problem with one guest fewer: a recursion.
- The output has `n!` lines, so nothing can be faster than writing them.

### Brute force

Python has a library function that does all the work. `itertools.permutations(names)` gives the arrangements of the **positions** `0` to `n − 1` in dictionary order. It treats the items by position, not by value, so it gives exactly the list order we want even when the names are not sorted.

Let's run it by hand on the first sample:

```text
permutations(["jai", "uma"])
  ("jai", "uma")     positions 0 1
  ("uma", "jai")     positions 1 0
count = 2
```

```python
out = [" ".join(p) for p in permutations(names)]
out.append(str(len(out)))
```

This is our `brute.py`. It is correct, and for `n ≤ 8` it is fast. But it hides the idea. Java and C have no such function, an interviewer will ask you to write it, and the next problems of this chapter (skipping duplicates, choosing only `k` guests, stopping early) need the recursion itself. So let's build it.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `seatAll(cur)` prints, in the right order, every full order that starts with the guests in `cur`, and returns how many it printed.

With that promise the function is short:

- **Base case:** `cur` has `n` guests. Every chair is full, so `cur` is one finished order. Write it as a line and return `1`.
- **Recursive case:** the next chair is chair `len(cur)`. For every guest `g` from `0` to `n − 1`, **in list order**: if `g` is already seated, skip it. Otherwise seat `g` (set `used[g]`, push `g` onto `cur`), call `seatAll(cur)`, add its count to `ways`, and then **unseat** `g` (pop it, clear `used[g]`). Return `ways`.

```python
def seat_all(names, used, cur, lines):
    n = len(names)
    if len(cur) == n:
        lines.append(" ".join(cur))
        return 1
    ways = 0
    for g in range(n):
        if used[g]:
            continue
        used[g] = True
        cur.append(names[g])
        ways += seat_all(names, used, cur, lines)
        cur.pop()
        used[g] = False
    return ways
```

Why is the order right? The loop gives the next chair to guest `0` first, then guest `1`, and so on. By the promise, the call for guest `g` prints all orders that start with `cur` plus `g`, and they are printed before the loop moves on to the next guest. So the orders come in blocks by the guest on this chair, and the blocks are in list order. That is exactly the dictionary order of the position lists.

Why is the count right? Each order is one leaf, and each leaf returns 1. Each inner call adds up its children. So the top call returns the number of leaves, which is `n!`.

Why may we trust the smaller calls? Look at the number of empty chairs. A call with `e` empty chairs only makes calls with `e − 1` empty chairs. After `n` steps we reach 0 empty chairs, the base case, which is surely right: one finished order, written once. If the promise holds for `e − 1`, the loop makes it hold for `e`. That is induction.

#### The recursion tree for the second sample

Each node shows `cur`. The edges show which guest takes the next chair.

```text
                                   []
                 tej /             | adi             \ ria
               [tej]             [adi]              [ria]
          adi /   \ ria      tej /   \ ria      tej /   \ adi
   [tej adi]  [tej ria]  [adi tej]  [adi ria]  [ria tej]  [ria adi]
       | ria     | adi      | ria      | tej      | adi      | tej
   [tej adi   [tej ria   [adi tej   [adi ria   [ria tej   [ria adi
    ria]       adi]       ria]       tej]       adi]       tej]
```

The root has 3 children, each of them has 2, and each of those has 1: `3 × 2 × 1 = 6` leaves. The leaves, read **left to right**, are the six lines of the output. The tree has `1 + 3 + 6 + 6 = 16` calls and is `n + 1 = 4` calls deep.

#### The stack frames, step by step

Here is the first sample as the call stack sees it. Each line is one event; the indentation is the depth. `cur` and `used` are **shared**: one list and one array for the whole search.

```text
f(cur=[], used=[F, F])          g = 0: seat jai, cur=[jai], used=[T, F]
  f(cur=[jai])                    g = 0 is used, skip; g = 1: seat uma, cur=[jai, uma]
    f(cur=[jai, uma])               leaf: write "jai uma", returns 1
  f(cur=[jai])                    ways = 1; unseat uma, used=[T, F]; loop ends, returns 1
f(cur=[])                       ways = 1; unseat jai, used=[F, F]
f(cur=[])                       g = 1: seat uma, cur=[uma], used=[F, T]
  f(cur=[uma])                    g = 0: seat jai, cur=[uma, jai], used=[T, T]
    f(cur=[uma, jai])               leaf: write "uma jai", returns 1
  f(cur=[uma])                    ways = 1; unseat jai, used=[F, T]; g = 1 is used, skip; returns 1
f(cur=[])                       ways = 2; unseat uma, used=[F, F]; returns 2
```

The last line prints `2`. Every seat has exactly one unseat in the same frame, so when the top call returns, `cur` is empty and `used` is all false again, exactly as the caller gave them.

> **Note:** In Java and C we keep `cur` as a fixed array and a `depth`. Seating guest `g` writes `cur[depth] = g`, and the next try at the same depth simply overwrites it, so there is nothing to pop. But `used[g]` must still be cleared by hand. The C++ and Python versions push and pop a list instead. Both are fine.

#### A wrong turn worth seeing

The first mistake is to forget `used[g] = False` after the call. The pop still happens, so `cur` looks fine. But the guest stays marked as seated. Trace the first sample: after `jai uma` is written, both guests are marked used. Back at the top, the loop tries `g = 1`, sees `used[1]` true, and stops. The output is `jai uma` and the count `1`. **Lesson: everything you change before the call, you undo after it. Two changes (push and mark) need two undos (pop and unmark).**

The second mistake is about the count. It is tempting to write `count++` at the top of the function, "one more call, one more answer". But inner calls are not answers; only the leaves are. For two guests the tree has 5 calls and 2 leaves, so that program prints `5`. For four guests it prints `65` instead of `24`. **Lesson: count where the answer is complete, in the base case.**

The third mistake is a different method that many people know from memory: the **swap method**. For chair `d`, swap each of the guests `d` to `n − 1` into place `d`, recurse on `d + 1`, and swap back. It lists every order exactly once, so the count is right. But look at the first list of this editorial, anu, ravi, om. The swap method gives:

```text
anu ravi om
anu om ravi
ravi anu om
ravi om anu
om ravi anu      asked: om anu ravi
om anu ravi      asked: om ravi anu
```

When `om` is swapped into chair 0, `anu` goes to the place `om` left, so the guests behind it are `ravi anu`, no longer in list order. Lines 5 and 6 come out swapped. With 2 guests both methods agree, which is why this bug hides on small tests. **Lesson: the swap method gives the right set, the used-array method gives the right order. Pick the method by what the statement asks.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case "`cur` has `n` guests", not `n − 1`? Yes.
- Does the loop go over **all** guests from `0` every time, and skip the used ones? Yes. Starting after the last seated guest would give combinations, not orders.
- Is the loop in list order, from `0` up to `n − 1`? Yes.
- Is there an unseat (pop and unmark) for every seat, right after the call? Yes.
- Is the count added only from the base case? Yes, the base case returns 1 and the others add.
- Is the output built in one string or list and printed once? Yes: 40320 separate prints are slow in some languages.
- In C, is the buffer large enough? 40320 lines of at most 35 characters fit in `40320 × 36` bytes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, guests jai and uma. The frames show each guest taking a chair, the leaf writing a full row, and each guest getting up again as the counts come back to 2.

[[visual:seating-dry-run]]

### What is the time complexity?

Count the calls. Depth `d` has `n × (n − 1) × ... × (n − d + 1)` calls, and the sum over all depths is less than `e × n!`, about `2.72 × n!`. Each call runs a loop of `n` steps, and each leaf builds a line of `n` names. So the time is `O(n! · n)`. The time complexity cannot be much better, because the output itself has `n!` lines of `n` names. For `n = 8` that is 40320 lines and about 109601 calls: well under a second in every language.

### What is the space complexity?

The stack holds at most `n + 1` frames, and `cur` and `used` hold `n` items each, so the search uses `O(n)`. The collected output is `O(n! · n)`, which we must produce anyway.

### Interesting observations

- The asked order is the dictionary order of the **positions**. If you sort the names first, the same code prints the orders in alphabetical order.
- The first line is the list and the last line is the list reversed. Line `(n − 1)! + 1` is the first one with guest `1` on chair 0.
- Each guest sits on chair 0 in exactly `(n − 1)!` orders.
- The tree has `n!` leaves but more inner calls than leaves only by a small factor (less than `e`), so building it is cheap compared to the output.

### Common mistakes

- Forgetting to unmark `used[g]`: only the first order comes out.
- Counting calls instead of leaves: the count is the size of the tree.
- Using the swap method: the right orders in the wrong order from `n = 3` on.
- Sorting the names: the output must follow the list, not the alphabet.
- Starting the loop at the last seated guest instead of `0`: that lists combinations, not orders.
- Printing line by line with a slow print in a 40320-line output.

### Edge cases our tests check

`n = 1`; two guests in reverse alphabetical order; names in falling order; names that are prefixes of each other (`abc ab a`); names already sorted; mixed name lengths; `n = 7` with 4-letter names (the longest lines); and `n = 8`, the longest output, 40321 lines.

### Interview follow-ups

- "Some guests have the same name, and the same order must not be printed twice." Sort, then skip guest `g` when it equals guest `g − 1` and guest `g − 1` is not seated. That is the `used[i − 1]` rule, the problem `distinct-arrangements-with-repeats` of this chapter.
- "Print only line number `k`." You don't need the list: `(n − 1)!` lines start with each guest, so `k` tells you the guest on chair 0 directly, and so on. That is the factorial number system.
- "Given one order, print the next one." Look at the order from the right; you will do it in `next-roll-number`.
- "Do it without recursion." Start from the list and call next permutation `n! − 1` times.
- "Choose only `k` of the `n` guests, order does not matter." That is a combination: the loop starts after the last chosen guest instead of at `0`. You will do it in `team-picks-k-of-n`.

**Reflection: in the subsets chapter each level of the tree was one item with two choices; here each level is one chair with "every free guest" as the choices, and the used array is what turns a loop over all guests into a list of permutations.**
