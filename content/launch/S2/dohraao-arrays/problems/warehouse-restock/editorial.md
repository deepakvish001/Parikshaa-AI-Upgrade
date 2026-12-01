## Problem

**For each check we get stock records "id qty". We must add up the records of every item, and print the items whose total is below `r`, in increasing id order, or `OK` when there are none. Each check starts from zero.**

```text
Input          Output
2              7 12
5 50           3 5 12
7 30
3 80
7 15
12 20
3 5
3 100
3 40
12 70
5 90
```

In the first check item 7 has `30 + 15 = 45` boxes, item 3 has `85` and item 12 has `20`. The totals 45 and 20 are below 50.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- We get `t` **checks**. Each check is **separate**: its own records, its own `r`.
- A record is an **item number** and a **quantity**. The same item can appear **many times**, and we must **add** its records.
- We print the items whose total is **below** `r`. Equal to `r` is not below.
- Only items that **appear** in the check count. An item with no record is not printed.
- The ids come out in **increasing order**, whatever order the records came in.

We write the whole program ourselves this time, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each check: read n and r, read n records
    //     add every record to its item
    //     print the low items in increasing order, or OK
    //     make the boxes clean for the next check
    return 0;
}
```

### Questions about the input

- How many different items can there be? **At most 1000**: the ids are 1 to 1000.
- Can an id repeat inside one check? **Yes**. That is why we add.
- Can a check be empty? **No**. `n` is at least 1.
- Is the input sorted by id? **No**.

### Questions about the numbers

- How big can a total get? At most `2·10^5 · 1000 = 2·10^8`, which fits in a 32-bit `int`.
- And `r`? **Up to 10^9**. Still fine for an `int`, but reading it as `long long` costs nothing.

### Questions about the output

- One line per check. Ids with single spaces, or the word `OK`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
r = 50: (7 30) (3 80) (7 15) (12 20) (3 5)   ->  7 12
```

**Why this example?** Two items repeat, and one item (3) is low on its first record but not after its second. We must finish adding before we judge.

```text
check 1, r = 5: (9 4)      ->  9
check 2, r = 5: (9 4)      ->  9
```

**Why this example?** The same check twice. If the totals are not cleared, item 9 has 8 boxes in the second check and we print `OK`. That is wrong.

```text
r = 2: (500 1)             ->  500
```

**Why this example?** Items 1 to 499 never appear. Their total is 0, which is below 2, but they must not be printed.

Some observations:

- The ids are **small**: 1 to 1000. A small value that we must count or add up points to a **count array**: one box per value.
- The answer must come out **in id order**. If we walk the boxes from 1 to 1000, the order is free. No sorting needed.
- A total of 0 can mean "no boxes" or "never counted". We need a second mark, `seen[id]`, to tell them apart.

### Brute force

For each id from 1 to 1000, walk all records of the check again and add the matching ones:

```python
for item_id in range(1, 1001):
    found = False
    s = 0
    for rid, q in recs:
        if rid == item_id:
            found = True
            s += q
    if found and s < r:
        low.append(str(item_id))
```

This is correct, but it reads every record 1000 times. With `2·10^5` records that is `2·10^8` steps. Too slow in Python.

### Optimal

One box per id. For each record we do `total[id] += qty` and `seen[id] = true`. Then we walk `id = 1 .. 1000` once: if `seen[id]` and `total[id] < r`, the id is low. In the same walk we set both boxes back to zero, so the next check starts clean.

Let's run it by hand on the first sample, starting from record 0:

- Record 0: `total[7] = 30`.
- Record 1: `total[3] = 80`.
- Record 2: `total[7] = 30 + 15 = 45`.
- Record 3: `total[12] = 20`.
- Record 4: `total[3] = 80 + 5 = 85`.
- Walk the ids: 3 has `85`, not below 50. 7 has `45`, low. 12 has `20`, low. The line is `7 12`, and boxes 3, 7 and 12 are reset to 0.

The second check finds clean boxes: 40, 90 and 70 for items 3, 5 and 12, all below 100, so the line is `3 5 12`.

A wrong turn worth seeing: we put the arrays outside `main` so they start at zero, and we forget that the **second** check also uses them. On the sample, the second check then sees item 3 with `85 + 40 = 125` and item 7 with `45`, although item 7 never appears there. It prints `5 7 12`. **Lesson: anything you reuse across test cases must be reset, and resetting only the boxes you used keeps it fast.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays of size 1001, so box 1000 exists? Yes.
- Do we add with `+=`, not `=`? Yes.
- Do we print only ids with `seen[id]` true? Yes.
- Is the test `total[id] < r`, strict? Yes.
- Is every used box reset before the next check? Yes, in the same walk.
- Do we print `OK` when the line is empty? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each record fills its box, and each check ends with clean boxes.

[[visual:warehouse-restock-dry-run]]

### What is the time complexity?

Each record is one addition, and each check walks 1000 boxes once, so the time complexity is `O(n + 1000)` per check. With at most 1000 checks the walks cost at most `10^6` steps in all.

### What is the space complexity?

`O(1000)` for the two arrays, plus the records of one check.

### Interesting observations

- Small ids turn "add up per item" into one array access per record.
- Walking the boxes in order gives sorted output for free.
- Resetting inside the printing walk means we never forget it and never pay for a separate clear.

### Common mistakes

- No reset between checks.
- Printing ids that never appeared, because their total 0 is below `r`.
- Using `<=` instead of `<`.

### Edge cases our tests check

A single record equal to `r`, the same check repeated, an id that appears only in the first check, ids given in decreasing order, totals exactly equal to `r`, checks where everything is `OK`, and checks where every item is low.

### Interview follow-ups

- "Ids go up to `10^9`." A count array is too big; that needs a map, which comes in a later stage.
- "Print the low items with their totals." The same walk, printing `id:total`.

**Reflection links a new idea to an old one: this is the count array from the frequency chapter, plus the reset rule we learned for many test cases.**
