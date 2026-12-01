## Problem

**Given an `n × n` grid of colour codes, count the pairs `(r, c)` where row `r`, read from left to right, is exactly the same as column `c`, read from top to bottom.**

```
Input:
4
2 7 2 5
7 1 7 3
2 7 2 5
5 3 5 9

Output:
6
```

Rows 1 and 3 both read `2 7 2 5`. Column 1, read downwards, is `2 7 2 5` too, and so is column 3. So rows 1 and 3 each match columns 1 and 3: that is `2 · 2 = 4` pairs. Row 2 reads `7 1 7 3`, the same as column 2: 1 more pair. Row 4 reads `5 3 5 9`, the same as column 4: 1 more. In total 6.

## Understand The Problem

Let's not jump to code. First let's be exact about what "match" means, because the whole answer hangs on it.

A row is read **from left to right**: row `r` is the list `g[r][1], g[r][2], ..., g[r][n]`. A column is read **from top to bottom**: column `c` is the list `g[1][c], g[2][c], ..., g[n][c]`. Both lists have exactly `n` codes. Row `r` matches column `c` when the 2 lists are equal **position by position**: the first code of the row equals the first code of the column, the second equals the second, and so on to the `n`-th.

Order matters. The row `1 2 3` and the column `3 2 1` hold the same codes, but they do not match. The row `1 2 3` and the column `1 2 3` do.

Now the counting rules, which are where people lose marks:

- **We count pairs `(r, c)`, not rows and not columns.** If 2 rows read `2 7 2 5` and 2 columns read `2 7 2 5`, every one of those rows pairs with every one of those columns: `2 · 2 = 4` pairs.
- **Equal rows are still different rows.** Rows 1 and 3 in the example look identical, but each of them makes its own pairs.
- **`r = c` is allowed.** Row 2 with column 2 is a perfectly good pair when they match. It is not special in any other way: row 1 can just as well match column 3.
- **The answer can be 0.** Then we print 0.

The shape of the solution, before we know it:

```
read the grid -> describe every row by 1 key -> count how many rows have each key
              -> for every column: build its key, add the number of rows with that key -> print the total
```

> **Note:** When a problem asks you to compare whole objects (a row, a word, a set of stops), first ask: "Can I turn each object into 1 value, so that equal objects give equal values and different objects give different values?" That value is a **signature**, or key. Once you have it, a hash map does all the comparing for you.

### Questions about the input

- How big is the grid? **`n` is from 1 to 400**, so at most 160000 codes.
- How big is a code? **From 1 to 10^9.** Codes can have 1 to 10 digits. That matters when we build string keys, as we will see.
- Is the grid always square? **Yes.** Rows and columns both have `n` codes, so every row can be compared with every column.

### Questions about the output

- How large can the answer be? **At most `n · n = 160000`,** when every row matches every column (for example, when every code is the same). That fits easily in a 32-bit `int`. We still add it up in a 64-bit variable in our code, which costs nothing.
- Can the answer be 0? **Yes,** when no row reads like any column.
- Is there exactly 1 right output? **Yes,** a single count.

Short questions, but they shape the code: the key must keep the order of the codes, must not mix up codes of different lengths, and the map must count rows, not just remember them.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 4 by 4 grid above → `6`.

**Why this example?** It has 2 equal rows that match 2 equal columns, which gives 4 pairs from 1 key. It is also symmetric (`g[r][c] = g[c][r]`), so every row matches the column with the same number. A solution that counts only `r = c` gets 4, and a solution that ignores repeated rows also gets 4. Neither reaches 6.

**Example 2:**

```
4 4 4
8 4 4
4 4 4
```

→ `4`.

**Why this example?** This grid is not symmetric. Rows 1 and 3 read `4 4 4`, and so do columns 2 and 3, so the matches are `(1, 2)`, `(1, 3)`, `(3, 2)` and `(3, 3)`. 3 of the 4 pairs have `r ≠ c`. Column 1 reads `4 8 4` and row 2 reads `8 4 4`: same codes, different order, no match. A solution that checks only row `r` against column `r` finds just `(3, 3)` and prints 1.

**Example 3:**

```
1 2
3 4
```

→ `0`.

**Why this example?** Nothing matches. The rows read `1 2` and `3 4`, the columns read `1 3` and `2 4`. The answer 0 must still be printed.

Let's start from index 0 on Example 2 and do it the slow way, comparing every row with every column:

- Row 1 `4 4 4` with column 1 `4 8 4`: the second code differs. No.
- Row 1 with column 2 `4 4 4`: all 3 equal. Yes, 1 pair.
- Row 1 with column 3 `4 4 4`: yes, 2 pairs.
- Row 2 `8 4 4` with columns 1, 2, 3: the first code is 8, while every column starts with 4. No, no, no.
- Row 3 `4 4 4` with column 1: no. With column 2: yes, 3 pairs. With column 3: yes, 4 pairs.

The answer is 4. Notice how much repeated work there was: row 3 is the same as row 1, and we compared it with every column all over again.

Observations:

- **A match is about whole lines.** Either all `n` codes agree, or the pair does not count.
- **Equal rows behave identically.** If rows 1 and 3 are the same, then any column that matches one matches the other. So we only need to know **how many** rows have each content.
- **For a column, the number of rows it matches is the number of rows with exactly its content.** So the answer is: for each column, add the number of rows that read the same as it.
- **That is a lookup.** If every row's content is stored as a key in a map with a count, each column needs 1 lookup.

### Brute force

The direct way compares every row with every column, code by code:

```
pairs = 0
for r = 1 to n:
    for c = 1 to n:
        same = true
        for k = 1 to n:
            if g[r][k] != g[k][c]: same = false, stop
        if same: pairs = pairs + 1
print pairs
```

The index trick to get right: the `k`-th code of row `r` is `g[r][k]`, and the `k`-th code of column `c` is `g[k][c]`. Swapping them gives a different (wrong) comparison.

This is clearly correct. How slow is it? There are `n · n` pairs, and each pair can take up to `n` comparisons, so up to `n^3` steps. For `n = 400` that is **6.4 · 10^7** comparisons in the worst case, which happens when many rows nearly match many columns (a grid of all-equal codes is the worst: every comparison runs to the end). In C or C++ that is fine, a few tens of milliseconds; our C program does exactly this, because C has no built-in hash map. In Python, 6.4 · 10^7 steps take many seconds. And the idea does not grow: for a 2000 by 2000 grid it would be 8 · 10^9 steps. The brute force is our `brute.py`, run on small tests.

> **Note:** A brute force that fits the limits in C++ is still worth improving when the better idea is just as short. Here the hashing version is O(n^2), reads every code a constant number of times, and is the pattern you will reuse for words, routes and dominoes in the rest of this chapter.

### Optimal

We turn every row into a **key**, count the keys in a hash map, and then look up each column's key.

What should the key be? It must keep the order of the codes, and 2 different rows must never get the same key. The simplest choice is a **string**: the codes written one after another, **with a separator** between them. Row 1 of Example 1 becomes `"2 7 2 5"`. In Python, a **tuple** like `(2, 7, 2, 5)` works too, because tuples can be dictionary keys.

```
rows = empty map from key to count
for r = 1 to n:
    key = g[r][1] + " " + g[r][2] + " " + ... + g[r][n]
    rows[key] = rows[key] + 1
pairs = 0
for c = 1 to n:
    key = g[1][c] + " " + g[2][c] + " " + ... + g[n][c]
    pairs = pairs + (rows[key] if key is in rows, else 0)
print pairs
```

Let's walk Example 2. The rows give the keys `"4 4 4"`, `"8 4 4"` and `"4 4 4"`, so the map is `{"4 4 4": 2, "8 4 4": 1}`. Now the columns:

- Column 1 reads `4 8 4`, key `"4 8 4"`. Not in the map: add 0. `pairs = 0`.
- Column 2 reads `4 4 4`, key `"4 4 4"`. The map says 2: `pairs = 2`.
- Column 3 reads `4 4 4` again: add 2, `pairs = 4`.

We print 4, the same as by hand, with 6 key builds and 3 lookups instead of 9 full comparisons.

**Why is it correct?** Column `c` matches row `r` exactly when their code lists are equal, which happens exactly when their keys are equal (we will make sure of that in a moment). So the number of rows that column `c` matches is the number of rows whose key equals the column's key, which is `rows[key]`. Adding that over all columns counts every matching pair `(r, c)` exactly once: each pair is counted when we handle its column `c`, and only then.

Now the tempting wrong turns.

The first is to store the rows in a **set**. It feels natural: "is there a row like this column?" is a set question. On Example 1, column 1 finds `"2 7 2 5"` in the set and adds 1. **But this gives the wrong answer!** 2 rows read `2 7 2 5`, so column 1 makes 2 pairs, not 1. The set version prints 4 instead of 6. The lesson: when the question is "how many", store a **count** per key, not just its presence.

The second wrong turn is the key without a separator. Gluing the codes as text looks fine on small digits: `2 7 2 5` becomes `"2725"`. But codes can have several digits. Look at

```
11 2
1 11
```

Row 2 reads `1 11`. Column 1 reads `11 1`. These are different: the first codes are 1 and 11. Glued without a separator, both become `"111"`, so the program counts a match that does not exist and prints 1 instead of 0. With a space, the keys are `"1 11"` and `"11 1"`, which differ. The separator must be a character that cannot appear inside a code: a space or a comma works, because codes are plain digits.

The third wrong turn is to compare row `r` only with column `r`. That is the test for a **symmetric** grid, a different question. It finds the 4 diagonal pairs of Example 1 and misses the 2 cross pairs, rows 1 and 3 with columns 3 and 1.

There is one more trap that does not show in short tests: using a weak "summary" as the key, like the sum of the codes. The rows `1 3` and `2 2` both sum to 4. A key must be **exact**: different lists, different keys. A string with separators or a tuple is exact. (Polynomial hashes are fast, but they can collide, and then you must also compare the lists.)

**C++: string keys with a space after every code.**

```cpp
unordered_map<string, int> rows;
rows.reserve(2 * n);
for (int r = 0; r < n; r++) {
    string key;
    for (int c = 0; c < n; c++) { key += g[r][c]; key += ' '; }
    rows[key]++;
}
long long pairs = 0;
for (int c = 0; c < n; c++) {
    string key;
    for (int r = 0; r < n; r++) { key += g[r][c]; key += ' '; }
    auto it = rows.find(key);
    if (it != rows.end()) pairs += it->second;
}
cout << pairs << "\n";
```

Here `g` is a grid of strings: we read each code with `cin >> g[r][c]` as text, so it goes into the key exactly as written. The input has no leading zeros, so equal codes always have equal text. We use `rows.find`, not `rows[key]`, for the columns: `rows[key]` would insert a new key with count 0 for every column that matches nothing. That is harmless for the answer but wastes memory.

**Java: the same with `StringBuilder` and `getOrDefault`.**

```java
HashMap<String, Integer> rows = new HashMap<>();
for (int r = 0; r < n; r++) {
    StringBuilder key = new StringBuilder();
    for (int c = 0; c < n; c++) key.append(g[r][c]).append(' ');
    rows.merge(key.toString(), 1, Integer::sum);
}
long pairs = 0;
for (int c = 0; c < n; c++) {
    StringBuilder key = new StringBuilder();
    for (int r = 0; r < n; r++) key.append(g[r][c]).append(' ');
    pairs += rows.getOrDefault(key.toString(), 0);
}
System.out.println(pairs);
```

Use a `StringBuilder`, not `key = key + ...` in a loop: adding to a `String` copies it every time, which turns building 1 key into O(n^2) work. `getOrDefault(key, 0)` gives 0 for a column whose key is not in the map.

## Writing The Solution

If the key idea is clear, this part is short. Sanity checks first:

- Does a row key read the row from column 1 to column `n`, and a column key read the column from row 1 to row `n`?
- Is there a separator between codes?
- Does the map store a **count** for each key?
- Does each column add the count for its key, and 0 when the key is missing?
- Is the final count printed even when it is 0?

[[code-tabs]]

The Python, C++, Java and JavaScript programs build string keys with spaces and use a hash map. The C program has no hash map, so it compares every row with every column and stops at the first difference; with `n ≤ 400` that is at most 6.4 · 10^7 cheap comparisons, fine in C. Java reads the codes with the `In` reader's `next()`, which returns each code as a `String`, ready for the key.

## Testing / Reflection

Let's run the code on Example 1 and watch the map of row keys fill up, then serve the columns.

[[visual:row-key-dry-run]]

The 4 rows give the map `{"2 7 2 5": 2, "7 1 7 3": 1, "5 3 5 9": 1}`. The columns then add 2, 1, 2 and 1, so the total is 6.

**Time complexity:** O(n^2) on average. Building 1 key reads `n` codes, so the `2n` keys read every code twice, `2 · n^2` codes in total (times the few digits of each code). Each of the `2n` map operations hashes a key of length O(n), which is also O(n^2) overall. For `n = 400` that is a few hundred thousand characters, against 6.4 · 10^7 comparisons for the brute force in the worst case.

**Space complexity:** O(n^2) for the grid and the keys.

Interesting observations:

- **A signature turns "compare objects" into "look up a value".** A whole row becomes 1 key, and the map compares keys for us.
- **A key must be exact.** Separators keep `1 11` and `11 1` apart; a plain sum would not.
- **Counts, not sets, when the answer counts pairs.** Duplicate rows each form their own pairs.
- **Rows go into the map, columns are looked up.** You could also do it the other way round, and the answer is the same: every pair is counted once from either side.

How we tested it:

- The brute force, comparing every pair code by code, checked every small test.
- Grids built from a few row "types", where many rows repeat, catch the set mistake.
- Grids with codes like 1, 11 and 111 placed so that rows and columns glue into the same digit string catch the missing separator.
- Grids that are not symmetric, with matches between row `r` and column `c ≠ r`, catch the "row `r` with column `r` only" mistake.
- Grids with all codes equal give the largest answer, `n · n`, and grids with no matches give 0.
- Grids with `n = 400` check the speed.

Common mistakes:

- Storing the rows in a set and adding 1 per column.
- Gluing codes without a separator.
- Comparing row `r` only with column `r`.
- Reading a column as `g[c][k]` instead of `g[k][c]`, which reads row `c` again.
- Using a lossy key, like the sum or the sorted codes, which forgets the order.
- In Java, building keys with `String +` in a loop, which is slow.

Related problems in this chapter: `same-route-groups` (a signature where order does **not** matter, so the stops are sorted first), `matching-domino-pairs` (a 2-number signature made by putting the smaller first) and `shortest-span-max-frequency` (a frequency map over single numbers).

Interview follow-ups:

- **What if the grid is `n × m` with `n ≠ m`?** A row has `m` codes and a column has `n`, so no row can match any column: the answer is 0. Say this edge case out loud in an interview.
- **What if each matching row-column pair should be counted once per distinct content?** Count the distinct keys that appear among both rows and columns: a set intersection instead of a sum of counts.
- **What if `n` were 5000, so keys get very long?** Use a polynomial hash of each line, computed in O(n) per line, as the map key, and compare the actual lists only when 2 hashes are equal, to rule out collisions.
- **What if row `r` should match column `c` read from bottom to top?** Build the column keys from row `n` up to row 1. Only the key changes; the counting stays the same.

**Revision card:** key = codes joined with a separator (or a tuple); `rows[key]` counts rows; for every column add `rows[column key]`, 0 if absent; O(n^2); traps: set instead of counts, no separator, row `r` only with column `r`.

**When the objects you compare are whole lines, make each line 1 exact key, count the keys, and let 1 lookup per column replace a whole row of comparisons.**
