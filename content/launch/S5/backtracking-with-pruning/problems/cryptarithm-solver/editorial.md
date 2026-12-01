## Problem

**A letter sum like `DAL+DAL=BALL` has 2 to 5 addends, words of at most 8 letters, and at most 10 different letters. Give the letters different digits, with no leading 0 on a word of two or more letters, so that the sum is right. Count the solutions and print the smallest one (digits read in alphabetical order of the letters). Write the column-by-column search `solveColumn(col, k, colSum, carry)` and the function `solvePuzzle(puzzle)` that prepares it.**

```text
Input           Output
1               1
DAL+DAL=BALL    750+750=1500
```

L + L must end in L, so L is 0. A + A must end in 0, so A is 5 and 1 is carried. D + D + 1 must end in 5, so D is 2 or 7, and only 7 leaves the carry that B needs. One solution: 750 + 750 = 1500.

## Understand The Problem

Let's not jump to code. A letter sum looks like a puzzle for people, but it is a clean search problem: 10 digits, at most 10 letters, and a rule that must hold at the end. The whole art is to find out **early** that a branch cannot hold.

> **Note:** We must count **all** solutions here, and also report the smallest. So the search cannot stop at the first solution. Every branch that could still hold one must be walked to the end, and the only way to be fast is to kill a branch the moment it breaks a rule.

Let's break the statement into its **key parts**:

- Every letter gets **one digit**; **different letters get different digits**.
- A word of **two or more** letters may **not start with 0**. A one-letter word may be 0.
- The addends must add up **exactly** to the result.
- We **count** the solutions and print the **smallest**: compare the digit strings of the letters in **alphabetical order**.
- Up to **3 puzzles** per test, each answered with a count and, if the count is not 0, one solved line.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void solveColumn(int col, int k, int colSum, int carry) {
    // base case: col == number of columns: a solution if carry == 0
    // k < letters in this column: give the k-th addend letter a digit (or use its digit), recurse with k + 1
    // all addend letters known: check the result letter against (colSum + carry) % 10, recurse with col + 1
}

long long solvePuzzle(const string& puzzle) {
    // split into words, check the lengths, find the letters and the leading letters
    // build the columns from the right, then call solveColumn(0, 0, 0, 0)
}
```

### Questions about the input

- How many addends? **2 to 5.**
- How long is a word? **1 to 8 letters**, and the result too.
- How many different letters? **At most 10**, so there are always enough digits to try.
- Can the same letter appear many times, even in one column? **Yes.** `GHEE+GHEE=KHEER` has E four times in the addends.
- Can a letter appear only in the result? **Yes.** B in `DAL+DAL=BALL` is such a letter.
- Can a word have one letter? **Yes**, and then it may be 0, like A in `A+A=A`.
- Are there spaces in a puzzle? **No.** A puzzle is one word of capital letters, `+` and `=`, so it can be read like a number.

### Questions about the output

- What do we print for a puzzle with no solution? **Only `0`.**
- Which solution do we print? **The one whose digits, in alphabetical order of the letters, form the smallest string.** All strings have the same length, so "smallest string" is the same as "smallest number".
- How big can the count be? **At most `10!`**, which fits in an `int`; in practice a few thousand at most.

Let's see the "smallest" rule on `TEA+TEA=CUP`. It has 64 solutions. The letters in alphabetical order are A, C, E, P, T, U.

```text
341+341=682   ->  A=1 C=6 E=4 P=2 T=3 U=8  ->  164238
342+342=684   ->  A=2 C=6 E=4 P=4 ...       (not a solution: E and P would both be 4)
351+351=702   ->  A=1 C=7 E=5 P=2 T=3 U=0  ->  175230
```

The first line gives `164238`, the second line is not a solution at all, and the third gives `175230`, which is bigger. Our program checks all 64 and keeps the smallest string, `164238`, and prints the puzzle with those digits: `341+341=682`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
DAL+DAL=BALL   ->  1 solution:  750+750=1500
```

**Why this example?** It is the first sample. Every column is decided by the one to its right: L by itself, then A because the column must end in L, then D because the column must end in A, then B because only a carry is left. It shows that **the carry links the columns**, and that a search from the right meets the strongest rules first.

```text
TEA+TEA=CUP   ->  64 solutions, smallest 341+341=682
RAS+RAS=RASA  ->  0
```

**Why this example?** These two are the second sample. The first has many solutions, so the program must really count, and must compare digit strings to choose the smallest. The second has none, because of the length of the result: twice a 3-digit number has at most 4 digits, and then the first digit is the carry 1, so R is 1, RAS is below 200, and twice it is below 400. The search finds this when the last column fails, but our cheap length check cannot: the lengths are fine here.

```text
JGPJZP+ZVNGY+VYYVP+NGMGJNJ+NJMGPNZS=YNMDGJDP   ->  1 solution
```

**Why this example?** It comes from our anti tests. It has all 10 letters, so a search that tries every way to give out the digits must look at `10! = 3628800` ways. That took about 10 seconds in Python for this one puzzle. The column search needs about `3.8 · 10^5` calls, a tenth of a second.

### Brute force

The simplest correct idea: try every way to give the letters different digits. For each one, skip it if a leading letter got 0, turn every word into a number, and check the sum.

```python
for digits in permutations(range(10), len(letters)):
    val = dict(zip(letters, digits))
    if any(val[ch] == 0 for ch in lead):
        continue
    if sum(number(w) for w in words) == number(result):
        count += 1
        # keep the smallest digit string
```

Because `permutations` gives the digit lists in increasing order, the first solution it meets is the smallest; but we must still go through all of them to count. With `n` letters there are `10 · 9 · ... · (10 − n + 1)` lists: 5040 for 4 letters, 151200 for 6, and 3628800 for 10. Our `brute.py` is this, and we run it on small puzzles to check the fast program. Run on a 10-letter puzzle it takes about 10 seconds; on 3 such puzzles in one test it gets TLE, which is what `wrong-all-permutations.py` does.

What is wrong with it is not the number of letters. It is **when it checks**. It gives digits to all 10 letters before it looks at a single column. If the last column already fails (say L + L does not end in L), all the `9!` ways to fill the other letters are wasted.

### Optimal

**First try: backtracking, but checking only at the end.** A natural first step is to write the brute force as backtracking: give the first letter a digit, then the second, and so on, and check the sum when all letters have digits. That is the "choose, explore, unchoose" template, and it is correct. But it builds exactly the same lists as `permutations` and checks them at the same moment, the end. It is just as slow. This is the wrong turn, and its lesson is the main lesson of this chapter: **a backtracking search is only as fast as its earliest check**. We need an order of letters where a rule can be checked after only a few of them.

**The right order: column by column, from the right.** Look at how you add on paper. You start at the last column, add its digits, write the last digit of the total under the line, and carry the rest to the next column. Each column needs only its own digits and the carry from its right. So if we give digits to the letters **in the order of the columns from the right**, then after the few letters of the last column we can already check the last digit of the result. A wrong choice dies after a handful of steps, not after all 10.

The state of the search is:

- `col`: the column we are working on, counted from the right (0 is the last column).
- `k`: how many addend letters of this column we have handled.
- `colSum`: the sum of the digits of those letters.
- `carry`: what the column to the right carried into this one.

`solveColumn(col, k, colSum, carry)` does one small step:

1. If `col` equals the number of columns of the result, every column is checked. It is a solution only if `carry == 0`: a carry left over would need one more digit in the result. Count it, and keep its digit string if it is the smallest so far.
2. If the column still has addend letters (`k` is smaller than their number), take the `k`-th one. If it already has a digit (from an earlier column, or an earlier row of this column), add that digit and go on with `k + 1`. If not, try every digit that is **not used** and is **not a leading 0** for this letter: choose it, explore with `k + 1`, unchoose it.
3. If every addend letter of the column has a digit, the result letter of the column must be `d = (colSum + carry) % 10`. If it already has a digit, that digit must be `d`, or the branch dies. If it has none, it gets `d`, but only if `d` is free and is not a leading 0. Then go to `col + 1` with the new carry `(colSum + carry) / 10`.

Three small tables carry the whole state of the choices. `val[ch]` is the digit of letter `ch`, or −1 while it has none. `used[d]` says whether digit `d` already belongs to some letter. `lead[ch]` says whether `ch` starts a word of two or more letters. Choosing a digit sets `val[ch]` and `used[d]`; unchoosing clears both. The result letter in step 3 is chosen and unchosen in exactly the same way; the only difference is that its digit is computed, not looped over.

Step 3 is the check that makes the search fast. It runs once per column, as soon as the column is complete, and it kills every branch whose column total ends in the wrong digit.

**Building the columns.** Before the search, `solvePuzzle` turns the words into a list of columns. Column `c` holds the `c`-th letter from the right of every addend that is long enough, top to bottom, and the `c`-th letter from the right of the result. For `GHEE+GHEE=KHEER`:

```text
column 0:  E E   result R
column 1:  E E   result E
column 2:  H H   result E
column 3:  G G   result H
column 4:  -     result K
```

Column 4 has no addend letters: it holds only the carry, which must become K. Short addends simply drop out of the higher columns. Building this list once means the search never has to look at the words again; it only walks down `cols[col]`.

**Checks before the search.** The result must have at least as many letters as the longest addend: a sum is never shorter than its largest part. And it can have at most one letter more: 5 addends below `10^L` add up to less than `5 · 10^L`, which has `L + 1` digits. If the lengths break either rule, the answer is 0 with no search at all. Our boundary tests have both cases.

**Why does the search count every solution exactly once?** Every letter of the puzzle appears in some column, either as an addend letter or as a result letter. The search gives a letter its digit the **first** time it meets the letter, in a fixed order (columns from the right, addend rows from the top, then the result letter), and never changes it inside that branch. So one complete branch is one full assignment of digits, and two different branches differ in some letter. A branch reaches the end only if every column was right with its carry and the final carry is 0, which is exactly how school addition proves a sum right. So the leaves we count are exactly the solutions, each once.

**Why we cannot stop at the first solution.** In other searches of this chapter the first answer found was the one to print, because the search tried choices in the same order as the answer was compared. Here the search gives digits in **column order**, but the answer is compared in **alphabetical order** of the letters. The two orders are different, so the first solution found need not be the smallest. On `TEA+TEA=CUP` the search meets `431+431=862` first (digit string `183246`, letters A C E P T U), then `341+341=682` (`164238`), then `351+351=702` (`175230`). The second one is the smallest of all 64. Since we must count anyway, we simply compare every solution with the best so far, and this costs one string comparison per solution.

**Cut: the forced digit.** Sometimes a column has only one addend letter left without a digit, and its result letter already has one. Then the digit is not a choice at all. If `x` is the unknown digit, the column says `(colSum + x + rest + carry) % 10 == result digit`, where `rest` is the sum of the known letters after it in the column. Only one digit from 0 to 9 can satisfy this:

```text
x = (resultDigit - colSum - carry - rest) mod 10
```

So we try just that `x` (if it is free and allowed) instead of all ten. Here is one column worked out. Say a column has the addend letters P, Q and R, and the result letter Q. Earlier columns already gave P = 3 and Q = 7, the carry into the column is 1, and R is new. The column says `3 + 7 + R + 1` must end in 7. So `R = (7 − 3 − 7 − 1) mod 10 = (−4) mod 10 = 6`. Check: `3 + 7 + 6 + 1 = 17`, which ends in 7, and the carry 1 goes left. Only R = 6 is tried; if 6 is already used, the branch dies at once, and the other nine digits are never touched. This is the "fewest choices first" rule from the lesson's sudoku: a cell with one possible digit is filled at once. It must be used with care: if the same letter appears again later in the column, it counts twice, and the formula is wrong; then we do not force it.

How much does it save? On many puzzles nothing, because the result letter of a column is often new when the column is reached. But when the result repeats letters, it bites. On the generated puzzle `HZJ+ODDM+AOJ=AIZAA`, the search makes 25574 calls without it and 6939 with it.

**A detail about `%` in other languages.** The value `resultDigit − colSum − carry − rest` is often negative. Python's `%` always returns a number from 0 to 9 for `% 10`. In C, C++, Java and JavaScript, `-7 % 10` is `-7`. So those versions write `((x % 10) + 10) % 10`. Forgetting this makes the forced digit negative, and then `used[d]` reads outside the array.

**Hand run of the first sample.** `DAL+DAL=BALL`. The columns from the right are:

```text
column 0:  L + L   result L
column 1:  A + A   result L
column 2:  D + D   result A
column 3:  (none)  result B
leading letters (no 0): D, B
```

Here is the search. Each line is a choice or a check; `next` means the column is right and the search moves left.

```text
col 0: L tries 0      -> 0 + 0 = 0, result L = 0 ok               next (carry 0)
  col 1: A tries 1..9 (0 is used)
         A = 1: 1 + 1 = 2, result L must be 2, but L = 0          dead
         ...
         A = 5: 5 + 5 = 10, result L must be 0, and L = 0 ok      next (carry 1)
    col 2: D tries 1..9 (not 0: leading; not 5: used)
           D = 1: 1 + 1 + 1 = 3, result A must be 3, but A = 5    dead
           D = 2: 2 + 2 + 1 = 5, result A = 5 ok                  next (carry 0)
      col 3: no addends, 0 + 0 = 0, B would be 0: used, and B leads  dead
           D = 7: 7 + 7 + 1 = 15, result A = 5 ok                 next (carry 1)
      col 3: 0 + 1 = 1, B = 1 is free                             next (carry 0)
        col 4: all columns done, carry 0                          solution: A=5 B=1 D=7 L=0
col 0: L tries 1..9   -> L + L ends in L only for L = 0           all dead
```

That is one solution, `5170` in letter order, printed as `750+750=1500`. The search makes 60 calls in all. The brute force would look at `10 · 9 · 8 · 7 = 5040` digit lists.

**A second run: `GHEE+GHEE=KHEER`.** This one shows the carry deciding a column. In column 0, E + E must give R. E = 0 would make R = 0 too, so E is at least 1, and R is `2E mod 10`. In column 1, E + E + carry must end in E itself, which means `E + carry` ends in 0. If E is below 5, column 0 carried nothing, and E would have to be 0: dead. If E is 5 or more, the carry is 1, and E must be 9. So after two columns only E = 9, R = 8 survives, with a carry of 1. In column 2, H + H + 1 must end in 9, so H is 4 or 9, and 9 is taken: H = 4, and `4 + 4 + 1 = 9` carries nothing. In column 3, G + G must end in 4, so G is 2 or 7. With G = 2 there is no carry, and column 4 would make K = 0, a leading zero: dead. With G = 7 the carry is 1 and K = 1. The single solution is `7499+7499=14998`, found in 81 calls.

**The recursion tree.** The same run, drawn by columns. Only the branches that pass a column check are shown.

```text
column 0:  L=0
column 1:    A=5  (carry 1)
column 2:      D=2  (carry 0)          D=7  (carry 1)
column 3:        B=0? used: dead         B=1  (carry 0)
end:                                       solution
```

Every other choice dies at the check of the column where it was made. That is why the tree is so thin: each column keeps only the digits that make that column right.

**Why from the right, and not from the left?** From the left, the first column is the biggest digit of the sum, and we do not know the carry coming into it, because the carry depends on all the columns to its right. We would have to guess the carry too, and the check would be weaker. From the right, the carry into column 0 is exactly 0, and every carry after it is known when we need it. The direction of the search follows the direction of the information. A small example: in `AB+CD=EF`, starting from the left would mean choosing A, C and E for the tens column while the carry from B + D is still unknown, so E could be A + C or A + C + 1, and the check "the tens column is right" cannot run until the units column is done. From the right, B and D come first, F is computed, the carry is known, and then the tens column is checked at once.

**What does a hard puzzle look like?** We ran a random search for puzzles that make our program slow, changing a letter at a time and keeping the change when the call count grew. The worst ones have 10 letters, long addends, and results whose letters are new in almost every column, so each column has to try many digits before its check can run. The slowest we found needs about `1.4 · 10^6` calls, about half a second in Python, and three of them in one test still pass. That is why `t` is at most 3.

**How deep does the recursion go?** One call per addend letter of a column, plus one for the result letter, per column: at most `8 · (5 + 1) = 48`, plus the final call: 49. Every language handles that with its normal stack.

## Writing The Solution

`solvePuzzle` splits the puzzle into words, checks the lengths, lists the letters in alphabetical order, marks the leading letters, and builds the columns from the right. `solveColumn` is the search above. The main function prints the count and, when it is not 0, rewrites the puzzle with the smallest digits.

[[code-tabs]]

A few details per language.

- Letters are stored as numbers 0 to 25 (`ch - 'A'`) in C, C++ and Java, so `val`, `lead` and `seen` are plain arrays of 26. Python and JavaScript use the letters themselves as keys.
- `used` has 10 places, one per digit. It is what makes "different letters, different digits" cheap: one array lookup per try.
- The smallest digit string is kept as a string and compared with `<` (C: `strcmp`). All strings have one digit per letter, so this is the same as comparing numbers.
- In Java, `split("\\+")` needs the backslashes because `+` means something in a pattern. In C we split by hand: letters go into the current word, and a `+`, `=` or the end of the string closes it.
- `val`, `lead` and `used` are reset at the start of every puzzle. With up to 3 puzzles per test, a digit left over from the last puzzle would quietly block a digit in the next one.

The main function reads `t`, then `t` puzzles, one word each. For every puzzle it prints the count. When the count is not 0, it walks over the puzzle text: `+` and `=` are copied, and every letter is replaced by the digit at its place in the alphabetical letter list, taken from the best digit string. For `DAL+DAL=BALL` the letter list is `ABDL` and the best string is `5170`, so D becomes 7, A becomes 5 and L becomes 0, and the line is `750+750=1500`. Building the line from the string, instead of from `val`, matters: when the search ends, `val` holds whatever the last branch left there, which after the final unchoose is nothing at all. The same holds for the count: it is kept in its own variable, outside the recursion.

> **Note:** The forced digit is the only place where the code computes a digit instead of trying all of them, so it is the place to test with care. A puzzle where it fires again and again is `HZJ+ODDM+AOJ=AIZAA`; a puzzle where it never fires is `DAL+DAL=BALL`, because there every unknown letter appears twice in its column. Our tests contain both kinds, and the brute force agrees with the reference on all the small ones.

## Testing / Reflection

Let's watch the search on the first sample. The frames stop at every column that passes its check and at the solution.

[[visual:letter-sum-dry-run]]

**Sanity checks.** Some answers you can work out by hand:

- `A+A=A` has exactly one solution, `0+0=0`: a single letter may be 0, and 0 is the only digit with `a + a = a`.
- `X+X=Y` has 4: X from 1 to 4 gives Y = 2X, and X = 0 would make Y = X.
- `A+B+C+D+E=F` has none: five different digits add up to at least `0 + 1 + 2 + 3 + 4 = 10`, which does not fit in one digit.
- `A+B=AB` has none: `10a + b = a + b` forces A to be 0, but A leads a two-letter word.

If the program agrees on these, the leading-zero rule, the final carry and the used digits are probably right.

One more puzzle you can solve in your head: `NO+ON=OK`. The two addends add up to `11 · (N + O)`. For the result to have two digits, `N + O` is at most 9, and then `11 · (N + O)` has two equal digits, like 44 or 77. So O and K would be the same digit: impossible. The answer is 0, and our edge test has it next to `GO+GO=OUT`, which has 4 solutions.

### What is the time complexity?

In the worst case the search can still try many assignments: backtracking has no small bound to prove. What we can say is that every call does `O(1)` work, except the forced-digit test, which looks at the rest of the column (at most 5 letters), and the solution step, which builds a digit string of at most 10 characters. So the time is about the number of calls, which we measured: about `1.4 · 10^6` on the worst puzzle we found, against `3628800` full assignments, each with a whole sum to check, for the brute force. The real gain is bigger than this ratio: the brute force does real work for every one of its lists, while most of our calls stop after one comparison. The hard part for the column search is the number of new addend letters in one column before its check: each one multiplies the choices by up to 10, and the check can only cut after the last of them. A column of five new letters means up to `10 · 9 · 8 · 7 · 6 = 30240` tries before one check. Puzzles that spread their letters, so that each column brings only one or two new ones, are fast.

### What is the space complexity?

`O(1)` beyond the input: `val` and `lead` for 26 letters, `used` for 10 digits, the columns (at most `8 · 5` letters), and a stack of at most 49 calls.

### Interesting observations

- **The order of the variables is the algorithm.** The brute force and our search choose from the same digits for the same letters. The only difference is the order in which letters get digits, and that order decides when a check can run. Choosing an order where every few choices complete a rule is the single most useful idea in backtracking.
- **The carry is the state that links the columns.** Without it, each column would be a separate small puzzle. With it, the columns form a chain, and the search walks along the chain carrying one small number.
- **Result letters are cheap.** A result letter is never tried with ten digits: its digit is computed from the column. Puzzles where many letters appear first in the result are easy; puzzles where the addends bring many new letters per column are the hard ones.
- **Counting and choosing the smallest can be done in one pass.** We do not store the solutions; we keep a count and one best string. A leaf updates both.
- **The same skeleton solves many puzzles.** A sudoku fills cells and checks rows, columns and boxes; this search fills letters and checks columns. In both, the speed comes from choosing an order in which a rule becomes checkable after very few choices, and from filling forced values first.
- **A slow program is still a good checker.** The brute force is far too slow for 10 letters, but on small puzzles it is simple enough to trust. Comparing the fast search with it on hundreds of small inputs is how we gained confidence in the forced digit and in the "smallest" rule, which are the easiest parts to get subtly wrong.
- **The count is a difficulty score.** For Pinky didi's stall, a puzzle with exactly one solution is a fair puzzle: there is one answer to find, and a player can be sure when they have it. A puzzle with 64 solutions, like `TEA+TEA=CUP`, is too easy; one with 0 is a trick. Counting is what turns our solver into a tool for making good puzzles.

### How we checked the prunes

On every small test (up to 7 letters) the brute force, which knows nothing about columns or carries, gave the same count and the same smallest solution as the reference. We also ran the reference with the forced digit switched off on all tests: the answers stayed the same, and only the number of calls changed. Here are some counts of calls:

```text
puzzle                                          letters   brute lists   calls (column search)
DAL+DAL=BALL                                          4          5040                      60
RAS+RAS=RASA                                          3           720                      48
GHEE+GHEE=KHEER                                       5         30240                      81
TEA+TEA=CUP                                           6        151200                     892
JGPJZP+ZVNGY+VYYVP+NGMGJNJ+NJMGPNZS=YNMDGJDP         10       3628800                  377060
DGECFGJ+DAIHJHE+DIA+HGEJGIF+DIB=DDEABGFC             10       3628800                 1401009
```

### How we chose the tests

Each wrong solution has tests aimed at it. The leading-zero bug changes the count of almost every puzzle with two-letter words: for `AB+CD=EF` it counts 692 instead of 476, and its smallest solution becomes `02+39=41`. The final-carry bug needs sums that overflow the result: for the same puzzle it counts 1008, and for `A+B=C` it counts 72 instead of 32, because `5 + 7 = 2` is accepted with a carry of 1 left over. The generator's `trunc` mode builds such puzzles on purpose by cutting the first digit off a real sum. The same-digit bug counts 3240 for `AB+CD=EF`, and 55 instead of 32 for `A+B=C`. The slow brute force meets the anti tests: every one of them has three puzzles that use all 10 digits, built from real sums so that each has at least one solution.

### Common mistakes

- **Allowing leading zeros.** For `AB+CD=EF` this counts sums like `08 + 15 = 23`, and the count is too big. (`wrong-leading-zero.py`)
- **Forgetting the final carry.** If the search ends after the last column without checking `carry == 0`, then `64 + 53 = 117` is counted for `AB+CD=EF`, as if the result were `17`. (`wrong-final-carry.cpp`)
- **Two letters with one digit.** Without the `used` check, `A+B=C` also counts `1 + 1 = 2`. (`wrong-same-digit.java`)
- **Trying all `10!` orders.** Correct, but about 10 seconds for one 10-letter puzzle in Python. (`wrong-all-permutations.py`, TLE)
- **A negative `%`** in C, C++, Java or JavaScript when computing the forced digit.
- **Forcing a digit for a letter that appears twice** in the rest of the column: the formula assumes it counts once.
- **Not resetting** `val`, `used` and `lead` between puzzles.
- **Giving the result letter its digit without the leading-zero test.** The rule applies to the result word too: `AA+BB=CDC` must not accept C = 0.
- **Comparing solutions in column order.** The first solution found is not the smallest in letter order; every solution must be compared.

### Edge cases our tests check

- Three single letters, `A+A=A` (all zeros), and `A+B=AB` (no solution because of a leading zero).
- 5 addends of 8 letters with 10 letters; results that are too short or too long for any sum.
- Columns where a letter equals its own result letter (`AB+CB=DB`), and columns with the same letters on both sides (`AB+BA=CC`).
- Results one digit longer than the addends, where the first result letter must be the carry.
- A puzzle with 5640 solutions, and tests with 0 solutions next to puzzles with many.
- Random small puzzles for the brute force, puzzles built from real sums, and puzzles whose sums overflow the result (for the final carry).
- Anti tests: three 10-letter puzzles per test, built from real sums so that every one of the 10 digits is used.
- The three slowest puzzles our random search found, together in one test, to check that the reference stays fast even then.

### Interview follow-ups

- **"Allow subtraction and multiplication."** Subtraction works the same way with a borrow instead of a carry. Multiplication by a word is harder: every column depends on many digits, so check a column only when all the letters it needs have digits, and try to order the letters so that this happens early.
- **"Find a puzzle with exactly one solution."** Build random sums, write them in letters, and run this counter; keep the puzzles whose count is 1. That is how puzzle books make them, and how `GHEE+GHEE=KHEER` was chosen for our sample.
- **"Use a bitmask for the used digits."** A 10-bit number instead of an array: `used >> d & 1` to test, `used | 1 << d` to choose. It makes the state small enough to pass as an argument, so there is nothing to undo.
- **"Print all solutions in order."** Keep the search, but collect the digit strings and sort them at the end, or order the digits tried for each letter so that the solutions come out sorted.
- **"Work in base 16, with up to 16 letters."** Replace 10 by the base everywhere: the digit loop, the `%`, the `/` and the size of `used`. The column method does not care about the base; the brute force, with `16!` orders, is hopeless.
- **"Some letters are already given."** Put their digits into `val` and mark them in `used` before the search. Every given letter turns into a free check, and the search gets faster.

**Reflection: the same choices in a better order can turn ten seconds into a tenth of a second. Give values in the order in which the rules can be checked, carry the small state that links one check to the next, and never fill a variable whose value is already forced.**
