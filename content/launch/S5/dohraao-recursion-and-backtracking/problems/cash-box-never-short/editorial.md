## Problem

**A cash box opens with `c` rupees. Given `n` cash entries (positive in, negative out), count the different lists of amounts, in some order, that never take the cash below 0. Equal amounts are not told apart. Also print the first such list in dictionary order.**

```text
Input        Output
3 0          2
5 -3 -2      5 -3 -2
```

The box opens empty, so the sale of 5 must come first. Then -3 and -2 can come in either order. That makes 2 lists, and `5 -3 -2` comes before `5 -2 -3`.

## Understand The Problem

Let's not jump to code. This is a revision problem, so it mixes two ideas from the module. One is about **arranging** things with repeats. The other is about **cutting** branches early. The statement names neither of them.

> **Note:** Before you code, write down what makes two answers "the same". Here two orders that give the same list of amounts are one answer. That single sentence decides half of the design.

Let's break the statement into its **key parts**:

- The box starts with `c ≥ 0` rupees.
- There are `n` **entries**, each a non-zero amount. Positive means cash in, negative means cash out.
- We arrange **all** the entries in some order.
- An order is **possible** if after every entry the cash is **at least 0**. Exactly 0 is fine.
- Two orders are the **same** when their lists of amounts are equal. Swapping two equal amounts changes nothing.
- We print the **count** of possible lists, and the **first** one in dictionary order (numbers compared as numbers, so negatives come first).
- If the count is 0, we print only `0`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countOrders(const vector<int>& a, int c) {
    // return the number of different lists of amounts that never take the cash below 0
    // and remember the first such list in dictionary order
}
```

We don't know the body yet. But we know the input (the amounts and `c`), the output (a count and maybe a list) and their types.

### Questions about the input

- Can `n` be 1? **Yes.** Then there is one list, and it is possible only if `c + a_1 ≥ 0`.
- Can amounts repeat? **Yes, a lot.** That is the heart of the problem.
- Can the box start empty? **Yes**, `c = 0`. Then the first entry must be a sale.
- Can every entry be a payment? **Yes.** Then the answer depends on whether `c` covers them all.
- Is an amount ever 0? **No.**

### Questions about the numbers

- How big can the count get? At most the number of different lists at all, which the statement caps at `2 · 10^5`. An `int` is enough.
- How big can the cash get? `10^4 + 16 · 1000 = 26000`. Small.
- Why the promise about `2 · 10^5` lists? Because a search that visits every possible list must be allowed to finish. With 16 different amounts there would be `16! ≈ 2 · 10^13` lists, and no program could even count them one by one. The promise is what makes listing them feasible.

### Questions about the output

- Two lines? **Yes**, when the count is at least 1. Only one line, `0`, otherwise.
- Dictionary order by numbers? **Yes**: `-10` comes before `-2`, and `-2` before `5`.

> **Note:** The promise is about lists **before** the box rule. The rule only removes lists, so the search we will write never finds more than `2 · 10^5` lists, and with the cuts it often finds far fewer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

We fill the order from left to right, one position at a time. At each position we choose an amount that is not used yet. This is the permutation tree from the permutations chapter. Here is the tree for the first sample, `[5, -3, -2]` with `c = 0`, where each box shows the cash after the chosen amount:

```text
                           start (cash 0)
             -3 /              | -2              \ 5
        (cash -3)           (cash -2)           (cash 5)
         SHORT               SHORT           -3 /      \ -2
                                         (cash 2)     (cash 3)
                                          -2 |          | -3
                                         (cash 0)     (cash 0)
                                          leaf         leaf
```

Two branches die at once: starting with a payment from an empty box makes it short. Under 5, both orders of the two payments survive. So the answer is 2.

Let's look at three examples before we write the plan.

```text
n = 1, c = 7, a = [-7]   ->  1, list -7
```

**Why this example?** The cash ends at **exactly** 0. The statement says that is allowed. A solution that checks `balance + v > 0` instead of `>= 0` prints 0 here.

```text
n = 4, c = 10, a = [-10, 20, -10, -10]   ->  2, list -10 20 -10 -10
```

**Why this example?** Three equal payments. If we build orders by **position**, each list appears `3! = 6` times, and we would count 12. The lists are fixed by where 20 stands: first or second works, third or last does not. It is our second sample.

```text
n = 4, c = 0, a = [-3, 1, 1, 1]   ->  1, list 1 1 1 -3
```

**Why this example?** The payment of 3 needs all three sales before it. The only list puts it last, and it empties the box. It shows that a branch may be fine for a while and still die later, so cuts must happen at the moment the cash would drop, not earlier.

Some observations:

- **Observation 1:** whether a branch is short depends only on the amounts placed so far: it is `c` plus their sum. Nothing placed later can undo a short moment that already happened. So as soon as the cash would drop below 0, the whole branch below is useless and can be cut.
- **Observation 2:** two equal amounts are interchangeable. If at some position we try "a 10" once, trying "another 10" at the same position grows exactly the same subtree again.
- **Observation 3:** if we try the amounts at each position in **increasing** order, the tree is walked in dictionary order of the lists, so the first full list we reach is the smallest one.

### Brute force

The simplest correct idea: make every order of the entries, remove repeats with a set, and check each list from left to right.

```python
good = []
for order in set(permutations(a)):
    balance = c
    ok = True
    for v in order:
        balance += v
        if balance < 0:
            ok = False
            break
    if ok:
        good.append(order)
```

It is correct. But `permutations` makes `n!` tuples, **by position**, before the set throws the repeats away. For `n = 16` that is `16! ≈ 2 · 10^13` tuples. Even when the answer is tiny, say 16 amounts where 15 are equal, the brute force still walks all of them. **Lesson: removing duplicates at the end costs as much as making them. They must never be made.**

A smarter-looking version puts the box check inside the recursion but still builds orders by position and removes repeats at the end. It cuts the short branches, but with 15 equal sales and one payment, nearly nothing is short, and there are still `15!` position orders behind each list. That is our `TLE` wrong solution.

### Optimal

Two changes fix both problems at once.

**Change 1: choose values, not positions.** Group the entries: let `vals` be the **different** amounts in increasing order, and `left[j]` the number of copies of `vals[j]` not placed yet. At each position, loop over the different values, and use value `j` only if `left[j] > 0`. Each different value is tried once per position, so every list of amounts is built **exactly once**.

**Change 2: cut short branches.** Before placing value `v`, check `balance + v ≥ 0`. If not, skip `v` at this position. By Observation 1, nothing below that branch could work.

```python
def build(balance):
    if len(path) == n:
        count += 1
        if not first:
            first.extend(path)
        return
    for j in range(len(vals)):
        if left[j] == 0:
            continue
        v = vals[j]
        if balance + v < 0:
            continue
        left[j] -= 1
        path.append(v)
        build(balance + v)
        path.pop()
        left[j] += 1
```

Use the leap of faith to trust it. **Promise:** when `path` holds a prefix that never went short, with cash `balance`, and `left` holds the copies not yet placed, `build(balance)` adds to `count` the number of different ways to finish the list without going short, and leaves `path` and `left` as it found them. If the list is full, there is exactly one way, the list itself. Otherwise every good finish starts with some different value `v` with copies left and `balance + v ≥ 0`; the loop tries each such `v` once, places one copy, trusts the call below to count the finishes that start with `v`, and then undoes the placement. Finishes starting with different values are different lists, and the loop never tries one value twice, so nothing is counted twice and nothing is missed.

The first list in dictionary order comes for free. The loop tries values from smallest to largest, so the tree is walked in dictionary order of the lists. The first time we reach a full list, it is the smallest possible one, and we copy it into `first`.

The chapter on permutations also showed another way to avoid repeats: sort the entries, keep a `used[]` array of positions, and skip entry `i` when `a[i] == a[i - 1]` and `a[i - 1]` is not used. That works too, but **only after sorting**: the trick assumes equal amounts sit next to each other. The count-of-copies way does not depend on sorting for correctness (only for the dictionary order), and its loop runs over the different values, which can be far fewer than `n`.

#### Hand run from index 0

Let's run the first sample: `a = [5, -3, -2]`, `c = 0`. Then `vals = [-3, -2, 5]` and `left = [1, 1, 1]`. The frames:

```text
build(0)            path = []
  try -3: 0 + -3 = -3 < 0   short, skip
  try -2: 0 + -2 = -2 < 0   short, skip
  try 5:  cash 5            place 5
  build(5)          path = [5]
    try -3: cash 2          place -3
    build(2)        path = [5, -3]
      try -2: cash 0        place -2
      build(0)      path = [5, -3, -2]   full: count = 1, first = 5 -3 -2
    try -2: cash 3          place -2
    build(3)        path = [5, -2]
      try -3: cash 0        place -3
      build(0)      path = [5, -2, -3]   full: count = 2
```

The count is 2 and the first list is `5 -3 -2`. Notice that inside `build(2)` the loop also looks at `-3` and `5`, but `left` is 0 for both, so they are skipped without a call.

#### Hand run on the second sample

`a = [-10, 20, -10, -10]`, `c = 10`. Here `vals = [-10, 20]` and `left = [3, 1]`.

```text
build(10)                    place -10 (left -10: 2)
  build(0)                   -10 would give -10: short. place 20 (left 20: 0)
    build(20)                place -10
      build(10)              place -10
        build(0)             full: count = 1, first = -10 20 -10 -10
  back in build(10): place 20
  build(30)                  place -10
    build(20)                place -10
      build(10)              place -10
        build(0)             full: count = 2
```

The count is 2. The three `-10` entries were never told apart: at each position the value `-10` was tried once, not three times. A search by position would have reached each of these two lists `3! = 6` times.

#### Hand run on the third example

`a = [-3, 1, 1, 1]`, `c = 0`, so `vals = [-3, 1]` and `left = [1, 3]`. At the first position `-3` is short, so only `1` is placed (cash 1). At the second position `-3` is short again (cash would be -2), so `1` is placed (cash 2). At the third position `-3` would give -1, still short, so the last `1` is placed (cash 3). At the fourth position only `-3` is left, and it gives cash 0: a full list, `1 1 1 -3`. The whole search made just five calls. The cuts did almost all of the work, which is typical when the box starts small.

#### Wrong turns worth seeing

**Wrong turn 1: positions instead of values.** A `used[]` array over positions, with no skip rule, is the permutation code most people remember. It counts orders of **entries**, so every list with repeated amounts is counted many times. On the second sample it prints 12. **Lesson: decide what "different" means before you count; here it is the list of amounts.**

**Wrong turn 2: `> 0` instead of `>= 0`.** "Never short" means the cash may touch 0. With `balance + v <= 0` as the cut, both lists of the first sample die, because both end at exactly 0. **Lesson: read the boundary word ("below", "at most", "never less than") and test the case that sits exactly on it.**

**Wrong turn 3: the skip trick without sorting.** `if a[i] == a[i - 1] and not used[i - 1]: skip` only removes repeats when equal amounts are neighbours. With the input `-10 20 -10 -10`, the first `-10` and the last two are apart, so the first `-10` and the third `-10` are both tried at the same position. The count grows, and the amounts are tried in input order, so the first list found is not the smallest either. **Lesson: a trick is tied to its setup. Copy the setup (sort first) together with the trick.**

**Wrong turn 4: dedupe at the end.** Build orders by position, put every full list into a set, print the set's size. Correct output, but with 15 equal sales and one payment, the search walks about `16!` paths to find 16 lists. **Lesson: the cost of a search is the size of the tree it walks, not the size of the answer.**

#### Why the cut is safe and the first leaf is the smallest

The cut is safe because "short" is a property of a **prefix**: if the cash after some prefix is below 0, then every list that starts with that prefix has a short moment, at that very point. No later entry changes the past. So cutting the branch never loses a good list.

The first leaf is the smallest list because of how dictionary order works. Compare two good lists by their first different position. Both have the same prefix up to there, so in our tree they share the path up to that position. At that position the loop tries the smaller value first, so the smaller list's whole subtree is walked before the bigger one's. Applying this to the first leaf against any other good list shows that no good list is smaller than the first one reached.

#### Why not a greedy rule?

A natural shortcut is to think: "the first list is easy, so maybe the count is easy too". The first list really is easy. Take, at each step, the smallest amount that keeps the cash at least 0. Since the final cash `c + sum` is the same for every order, any prefix that never went short can always be finished: put all the remaining sales next and the remaining payments last, and the lowest point is the end, `c + sum`. So the greedy never gets stuck when the answer is at least 1, and it builds the smallest list.

But the count is a different story. The number of good finishes after a prefix depends on the exact cash and on exactly which amounts are left, and no simple formula gives it for arbitrary amounts. That is why we search. The greedy is still useful as a check: on every test, the first list our search prints must equal the list the greedy builds.

#### Two ways to skip repeats, side by side

Take `a = [2, -1, 2]` and `c = 0`. The different lists of these amounts are `-1 2 2`, `2 -1 2` and `2 2 -1`; the first one starts short, so the answer is 2.

**With copy counts:** `vals = [-1, 2]`, `left = [1, 2]`.

```text
position 1: try -1 (short), try 2 -> cash 2, left = [1, 1]
  position 2: try -1 -> cash 1, left = [0, 1]
    position 3: try 2 -> cash 3, full list 2 -1 2
  position 2: try 2 -> cash 4, left = [1, 0]
    position 3: try -1 -> cash 3, full list 2 2 -1
```

Each value is tried once per position. Two lists, no repeats.

**With the sorted skip trick:** sort to `[-1, 2, 2]`, positions 0, 1 and 2. At a position, position 2 is skipped while position 1 (the equal amount just before it) is unused. So the second `2` can only be used after the first `2`, and the two equal amounts always appear in the same relative order. That also builds each list exactly once.

**Without sorting:** the input order `[2, -1, 2]` puts the two `2` entries at positions 0 and 2, which are not neighbours. The skip rule compares position 2 with position 1, which holds `-1`, so it never fires. At the first position both `2` entries are tried, and each of the two lists is built twice: the count becomes 4. This is exactly the `wrong-no-sort` solution.

#### How deep, how fast, how much memory?

The recursion is one frame per position, at most `n + 1 = 17` frames. Each frame loops over the different values, at most 16.

How many calls? Every call is a prefix that never went short, and different calls are different prefixes. A prefix of length `n` is a full list, and there are at most `2 · 10^5` of those. A prefix of length `n - 1` has exactly one way to finish (one amount is left), so there are at most `2 · 10^5` of those too. Shorter prefixes are fewer still in the typical case. So the number of calls is a small multiple of `2 · 10^5`, and the work is that times the loop over different values. In practice the Python reference needs well under a second on our biggest tests, and C++ a few milliseconds.

The memory is the path, the copy counts and the first list: `O(n)`.

#### A few counts to know

Two of our boundary tests are worth remembering:

- `8` sales of `1000` and `8` payments of `1000` with `c = 10^4`: the box never goes short, whatever the order, so the answer is the number of lists, `16! / (8! · 8!) = 12870`.
- `8` sales of `1` and `8` payments of `1` with an empty box: the cash must never dip below 0, which is the classic "balanced brackets" rule. There are `1430` such lists. That is a Catalan number; you will meet those again.

The first number checks the copy counts, the second checks the cuts.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `vals` the different amounts in **increasing** order, with `left[j]` their copy counts? Yes.
- Does the loop skip a value with `left[j] == 0`? Yes.
- Is the cut `balance + v < 0`, so that exactly 0 is allowed? Yes.
- Is `left[j]` given back and the amount popped from `path` after the call? Yes.
- Is `first` copied only at the **first** full list? Yes.
- When the count is 0, do we print only `0`? Yes.

The Python, C++ and Java references keep `balance`, `v` and `count` in named variables, so the dry run can show each cut, each placement and each full list.

[[code-tabs]]

Notice how short this part is. The real work was in the thinking: what "different" means, and when a branch is dead.

## Testing / Reflection

Let's watch the code on the first sample. The two payments are cut at the start, then the sale is placed and both orders of the payments reach a full list.

[[visual:cash-box-dry-run]]

### What is the time complexity?

The search makes one call per good prefix, and each call loops over the `d` different amounts. With `L ≤ 2 · 10^5` lists, the number of calls is at most about `L · n` and usually close to `L`, so the time complexity is `O(L · n · d)` in the worst case and much less in practice. The brute force is `O(n! · n)`.

### What is the space complexity?

`O(n)`: the path, the copy counts, the first list and at most 17 frames.

### Interesting observations

- Grouping equal items with a **count of copies** is the cleanest way to build arrangements with repeats. It never makes a repeat, so it needs no set and no skip rule.
- The box rule is a **prefix** rule, and prefix rules are perfect for cutting: the first moment a prefix breaks the rule, the whole branch is dead.
- The promise in the statement is a **work bound**. Many search problems carry one, sometimes hidden in the limits. When you see an odd promise like "at most `2 · 10^5` lists", ask what search it is meant to make safe.
- Trying choices in increasing order turns "the first one found" into "the smallest one". Many problems that ask for the lexicographically first answer are solved this way.
- With all sales first and then all payments, a list works if and only if `c + sum ≥ 0` at the very end. So checking that one sum tells us at once whether the answer is 0. Our code does not need it, but it is a quick sanity check.

### Common mistakes

- Counting orders of positions, not lists of amounts.
- Cutting at `<= 0` instead of `< 0`.
- Using the skip-equal trick on unsorted entries.
- Forgetting to give back `left[j]` (or pop the path) after the call, which corrupts every later branch.
- Saving `first` at every leaf instead of only the first one, which prints the last list.
- Printing an empty second line when the count is 0.
- Comparing the lists as strings instead of numbers: as text, `-2` comes before `-3` and `10` before `9`, which is not the order the statement asks for. Our values are compared as integers, so the loop order is right.

### Edge cases our tests check

One entry (a sale; a payment from an empty box; a payment that empties the box exactly), only payments, all amounts equal, the cash touching 0 again and again, a payment that must come last, 12870 lists with a big box, the 1430 bracket-like lists with an empty box, 181440 lists before the rule, sixteen entries with fifteen equal (the test that stops position-based search), and answers of 0.

### Interview follow-ups

- "Print all the possible lists." The same search, printing at each leaf. The output can be `2 · 10^5` lines, which is why this problem asks only for the count and the first list.
- "The box also has a limit, it can hold at most `M` rupees." Add a second cut: `balance + v ≤ M`. Both cuts are prefix rules, so the proof does not change.
- "Only count, no first list, and the amounts are only `+1` and `-1`." Then a table by (sales left, payments left, cash) counts without listing, in polynomial time. That is a dynamic programming idea for the next stage.
- "What if the order of equal amounts matters, because each entry has a bill number?" Then entries are different objects, and the position-based search (with the same cut) is the right one. The promise on the number of lists would have to become a promise on the number of orders of entries.
- "Find the k-th possible list in dictionary order." Count the finishes below each branch first; skip whole branches whose count is smaller than what is left of `k`.

**Reflection: this problem joined two tools of the module. Arranging values with a count of copies builds every list of amounts exactly once, and a prefix rule lets the search cut a branch the moment the cash would go short.**
