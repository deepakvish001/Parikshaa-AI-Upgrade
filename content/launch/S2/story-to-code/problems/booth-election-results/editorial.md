## Problem

**`b` booths each report the votes of `m` candidates. Print the overall winner (the most total votes, the smaller id on a tie), and for each candidate the number of booths they won (the most votes at that booth, the smaller id on a tie).**

```text
Input          Output
4 3            2
120 340 90     1 2 1
300 280 310
200 150 200
50 60 40
```

Booth 1 goes to candidate 2, booth 2 to candidate 3, booth 3 is a tie between candidates 1 and 3 and goes to candidate 1, and booth 4 goes to candidate 2. The totals are 670, 830 and 640, so candidate 2 wins overall.

## Understand The Problem

Let's not jump to code. An election story has many numbers and two kinds of "winning", and the most common bug is to mix them up. We use the habit from the lesson: pull out the **input**, the **output** and the **rules**, and treat everything else as decoration.

> **Note:** In an interview, write down every output the problem asks for before you plan anything. Here there are two outputs, and they use two different rules. Saying "the winner is by votes, the booth count is by booth leaders" out loud is the first step of the solution.

Let's break the statement into its **key parts**:

- **Input:** `b` and `m`, then `b` lines, one per booth. Line `i` has `m` numbers: the votes of candidates 1 to `m` at booth `i`.
- **Output, line 1:** the id of the **overall winner**.
- **Output, line 2:** `m` numbers: **booths won** by each candidate, in id order.
- **Rule 1:** the overall winner has the **most total votes**. Total means the sum over all booths.
- **Rule 2:** a booth is won by the candidate with the **most votes at that booth**.
- **Rule 3:** every **tie** goes to the **smaller id**: for a booth and for the overall result.
- **Rule 4:** the winner is decided **by votes, not by booths**. The statement says this on purpose, because a candidate can win the most booths and still lose.

Pune, Shivaji Nagar and Mrs Deshpande are decoration. The words that matter are "most total votes", "most votes at that booth" and "smaller id".

The numbers in the input form a table: one row per booth, one column per candidate. Reading the table row by row gives us one booth at a time. The **total** of a candidate is the sum of its **column**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int leaderOf(const vector<long long>& a) {
    // index of the biggest value, the smaller index on a tie
}

void addBooth(vector<long long>& totals, vector<int>& won, const vector<long long>& row) {
    // add row into totals, and give this booth to its leader
}
```

We don't know the bodies yet. But look at the parameters. `row` is passed as `const&`: we only read it. `totals` and `won` are passed as `&`: `addBooth` **changes** them, and the change must be seen by `main`. This is the passing rule from the earlier chapter, used for a real reason.

### Questions about the booths and candidates

- Can there be only one candidate? **Yes**. Then that candidate wins every booth and the election.
- Can there be only one booth? **Yes**.
- How big can the table be? **`b · m ≤ 2·10^5` numbers.** It can be 1 booth with 200,000 candidates, or 200,000 booths with 1 candidate, or anything between.

### Questions about the votes

- Can a count be 0? **Yes**. A whole booth can have 0 votes for everyone. Then all candidates tie, and candidate 1 wins that booth.
- How big can one count be? **Up to 10^9.** That fits in an `int`.
- How big can a total be? Up to `2·10^5 × 10^9 = 2·10^14`. That does **not** fit in an `int`. The totals need `long long` (C++) or `long` (Java).

> **Note:** One count fits in `int`, but a sum of many counts does not. The lesson's rule is to multiply the biggest values: here, the number of booths times the biggest count. Even 3 booths with 10^9 votes each already pass the `int` limit of about 2.1·10^9.

### Questions about the output

- Ids start at 1, but array indexes start at 0. Candidate `j + 1` is in box `j`. So we print `leaderOf(totals) + 1`.
- The second line has all `m` numbers, including the 0s of candidates who won no booth.
- There is always exactly one winner, because a tie is settled by the id.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The lesson's best habit: **solve a small example by hand first.**

```text
4 3
120 340 90
300 280 310
200 150 200
50 60 40
```

**Why this example?** Every candidate wins at least one booth, there is a booth tie, and the totals are close enough that we must really add them. It is the first sample, small enough to do on paper.

Booth leaders: 340 is the biggest in row 1, so candidate 2. 310 in row 2, so candidate 3. Row 3 has 200 twice, for candidates 1 and 3; the smaller id wins, so candidate 1. Row 4: 60, candidate 2. Booths won: `1 2 1`. Column sums: `120 + 300 + 200 + 50 = 670`, `340 + 280 + 150 + 60 = 830`, `90 + 310 + 200 + 40 = 640`. Winner: candidate 2.

```text
4 2
0 0
10 900
60 50
40 30
```

**Why this example?** It separates the two kinds of winning. Candidate 1 wins 3 booths (the empty one by the tie rule, and two close ones), but candidate 2 has 980 votes against 110. The winner is candidate 2, with only 1 booth. Any code that picks the winner by booths prints 1 here.

```text
3 2
1000000000 700000000
1000000000 700000000
1000000000 700000000
```

**Why this example?** It tests the type. The totals are `3·10^9` and `2.1·10^9`. In 64 bits candidate 1 wins. In 32 bits the first total wraps around to a negative number, while the second one just fits, so `int` code says candidate 2.

We will use the first example for our hand run, because it has a booth tie and every candidate wins something.

Some observations:

- "Who leads this booth?" and "who leads the totals?" are the **same question** on two different arrays: find the index of the biggest value, the smaller index on a tie. We should write that once.
- A booth's leader depends only on its own row. We do not need the other booths to decide it.
- A total is a running sum: start at 0 and add each booth's count when the booth is read.
- So we never need to keep the whole table. One row at a time is enough, plus two arrays of size `m`: `totals` and `won`.

### Brute force

The most direct idea follows the words of the rules. "Candidate `j` leads" means: every other candidate `k` has fewer votes, or the same votes and a bigger id. We can check that for every pair `(j, k)`.

```python
def leads(a, j):
    return all(a[k] < a[j] or (a[k] == a[j] and k > j) for k in range(len(a)) if k != j)
```

Store all booths, call `leads` for every candidate of every booth, then build the column totals and call `leads` on them too. This is correct, and the tie rule is written exactly as the statement says, so it is a good checker for small tests.

But each `leads` call is `O(m)`, and we call it `m` times per booth: `O(m^2)` per booth, `O(b · m^2)` in total. With 1 booth and 200,000 candidates that is `4·10^10` comparisons. Far too slow.

### Optimal

We do not need to test every candidate against every other. One walk over the array is enough: keep the index of the best value so far, and move it only when we see something **strictly** bigger.

```python
def leader_of(a):
    best = 0
    for j in range(1, len(a)):
        if a[j] > a[best]:
            best = j
    return best
```

Why does this settle ties correctly? Because the walk goes from small index to big index, and a value that is only **equal** to the best does not move `best`. So the first index with the biggest value stays, and the first index is the smallest id. **The tie rule is built into the `>`.**

Why do we keep the best **index** and not the best **value**? Because the question asks "who", not "how many". If we keep only the biggest value, we know that someone got 340 votes, but not which candidate. With the index we have both: the value is just `a[best]`. And we start `best` at index 0, a real candidate, not at some made-up value like 0 votes. Starting from a real element is the same habit as in the functions chapter, where the answer never started at 0 because scores could be negative. Here the counts cannot be negative, but a booth where everyone has 0 votes would leave a "best value = 0, best index = none" start with no leader at all.

Then one booth is two small steps:

```python
def add_booth(totals, won, row):
    for j in range(len(row)):
        totals[j] += row[j]
    leader = leader_of(row)
    won[leader] += 1
```

And `main` calls `add_booth` once per booth, then prints `leader_of(totals) + 1` and `won`. The same `leader_of` answers both questions.

Let's run it by hand on the first example, starting from index 0. `totals = [0, 0, 0]`, `won = [0, 0, 0]`.

- Booth 1, `row = [120, 340, 90]`. Totals become `[120, 340, 90]`. `leader_of`: `best = 0`; `j = 1`: `340 > 120`, so `best = 1`; `j = 2`: `90 > 340`? No. Leader is index 1. `won = [0, 1, 0]`.
- Booth 2, `row = [300, 280, 310]`. Totals `[420, 620, 400]`. `best = 0`; `280 > 300`? No; `310 > 300`? Yes, `best = 2`. `won = [0, 1, 1]`.
- Booth 3, `row = [200, 150, 200]`. Totals `[620, 770, 600]`. `best = 0`; `150 > 200`? No; `200 > 200`? **No**, so `best` stays 0. `won = [1, 1, 1]`.
- Booth 4, `row = [50, 60, 40]`. Totals `[670, 830, 640]`. `best = 0`; `60 > 50`? Yes, `best = 1`; `40 > 60`? No. `won = [1, 2, 1]`.
- Overall: `leader_of([670, 830, 640])` is index 1, so we print `2`, then `1 2 1`.

> **Note:** Booth 3 is the moment to slow down. With `>=` instead of `>`, `best` would move to index 2 on the equal 200, and candidate 3 would get the booth. One character decides who wins a tie, so say the tie rule out loud while you write the comparison.

A wrong turn worth seeing: after counting `won`, it is tempting to print `leader_of(won) + 1`, "the one who won the most booths". On the second example that prints 1, but candidate 2 has 980 votes against 110. **Lesson: when a story has two measures of winning, write down which measure each output uses, and check the code against that note.**

A second wrong turn, quieter: `int totals[m]`. Every test with small counts passes. Then the third example arrives, the first total wraps to `-1294967296`, and candidate 2 "wins". **Lesson: a single value can fit while the sum of many does not. Choose the type for the sum, not for one input number.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `leaderOf` start at index 0 and compare with `>`, strictly? Yes.
- Does `leaderOf` work for an array of size 1? Yes: the loop does not run, and it returns 0.
- Are `totals` `long long` / `long`? Yes.
- Do `totals` and `won` come into `addBooth` by reference, so `main` sees the changes? In C++ we pass `&`; in Java arrays are references; in Python and JavaScript lists are shared.
- Do we print the id, `leaderOf(totals) + 1`, and not the index?
- Do we print all `m` booth counts, 0s included?

[[code-tabs]]

Notice how short each function is. The real work was in thinking: seeing that both questions are the same `leaderOf`, and that the tie rule lives in one `>`.

## Testing / Reflection

Let's watch the code on the first sample, booth by booth: each booth's leader, the booths won, the running totals, and the final winner.

[[visual:booth-results-dry-run]]

### What is the time complexity?

Each booth costs `O(m)`: one loop adds the row into the totals, and `leaderOf` walks the row once. With `b` booths that is `O(b · m)`. The final `leaderOf(totals)` adds `O(m)`. So the time complexity is `O(b · m)`, the size of the input, which is the best possible: we must read every count at least once.

### What is the space complexity?

`O(m)` extra: the arrays `totals`, `won` and one `row`. We never store the whole table.

### Interesting observations

- One function, two uses. `leaderOf` decides each booth and the whole election. Writing it once means the tie rule is written once, so it cannot be right in one place and wrong in the other.
- The tie rule did not need an `if` of its own. Walking from left to right and moving only on `>` gives "smallest index on a tie" for free. With `>=` it would give "largest index on a tie", also for free. The direction of the walk and the strictness of the comparison together decide the rule.
- Passing by reference is what lets `addBooth` be a small function. Without it, `addBooth` would have to return two arrays.
- Reading one row at a time keeps the memory at `O(m)`, even when the table has 200,000 numbers.
- The brute force wrote the tie rule word for word. That makes it slow, but very easy to trust, which is exactly what a checker should be.

### Common mistakes

- Picking the overall winner by booths won instead of by total votes.
- Using `>=` in `leaderOf`, which sends every tie to the larger id.
- Keeping the totals in `int`.
- Printing the index instead of the id, so every answer is 1 too small.
- Starting from a made-up best value instead of at index 0, so a booth where everyone has 0 votes has no leader at all.

### Edge cases our tests check

Every booth empty; an overall tie; a single candidate; a single booth with a tie in the middle; more booths but fewer votes; totals of `3·10^9` against `2.1·10^9`; the last candidate winning everything; one booth with 200,000 candidates; 200,000 booths with one candidate; and big tables full of ties.

### Interview follow-ups

- "What if the booths arrive live, one at a time, and you must announce the current leader after each one?" `addBooth` already keeps the running totals, so call `leaderOf(totals)` after each booth. That is `O(m)` per booth; with a smarter structure it can be faster, a later topic.
- "What if a tie should go to the candidate who reached the total first?" Then we need to remember when each total was reached, and the simple left-to-right rule is not enough.
- "Which candidate came second?" Keep a second best index while walking, and think about ties again.

**Reflection links a new idea to an old one: the "biggest of a few numbers" from the functions chapter became `leaderOf` over an array, and the same small function, passed the right arrays by reference, answered both questions of the election.**
