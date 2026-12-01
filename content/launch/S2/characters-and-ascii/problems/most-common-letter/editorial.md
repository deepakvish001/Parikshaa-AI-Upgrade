## Problem

**We get one line of text. Ignoring case and every character that is not a letter, we must print the most common letter (as a small letter) and its count. On a tie the earlier letter wins, and with no letters we print `NONE`. We write `letterCounts(s)` and `bestIndex(cnt)`.**

```text
Input            Output
Dhoni, Dhoni!    d 2
```

Five letters, `d`, `h`, `o`, `n` and `i`, each appear twice. It is a tie, and `d` comes first in the alphabet.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem has three rules hiding in it: case, ties and the empty case. Ask about each one.

Let's break the statement into its **key parts**:

- We get **one line** with spaces, so we **read the whole line**.
- **`M` and `m` are the same letter.** We count them together.
- Digits, spaces and signs are **skipped**.
- We print the **letter in small form** and its **count**.
- **Tie:** the letter **earlier in the alphabet** wins. **No letters:** print **`NONE`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> letterCounts(const string& s) {
    vector<int> cnt(26, 0);
    // box c - 'a' for every letter, capitals made small first
    return cnt;
}

int bestIndex(const vector<int>& cnt) {
    // the box with the biggest count, the earlier one on a tie; -1 if all are 0
}
```

We don't know the loops yet. But we see two jobs: **count**, then **pick**. Each gets its own function, and `-1` is the signal for `NONE`.

### Questions about the line

- Can it be empty? **No**. At least 1 character.
- How long can it be? **Up to 10^5 characters.**
- Can it have no letters? **Yes**. Then we print `NONE`.

### Questions about the counts

- How big can a count be? **Up to 10^5.** An `int` is enough.
- Can two letters tie? **Yes**. The earlier letter wins.

> **Note:** A tie rule like "the earlier letter wins" usually decides between `>` and `>=` in your code. Write the rule down before you write the comparison.

### Questions about the output

- One line: a small letter, a space and a number, or the word `NONE`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Mumbai Mumbai MUMBAI 2026   ->  m 6
```

**Why this example?** The letter `m` appears as `M` and as `m`. Counting the cases apart gives `M` only 4, and the answer would be wrong.

```text
2026 ?! 42   ->  NONE
```

**Why this example?** There is no letter. Code that starts the best box at `0` prints `a 0` here.

```text
Dhoni, Dhoni!   ->  d 2
```

**Why this example?** It is a five-way tie, with capitals, a comma, a space and a `!`. It tests the tie rule and the skipping, and it is short. We will use it for our hand run.

Some observations:

- After making capitals small, there are only **26 letters**, so a **26-box count array** with index `c − 'a'` holds every count.
- The box index **is** the alphabet order. If we scan the boxes from 0 to 25, the first box we meet with the top count is the earliest letter.
- So the tie rule comes free if we **only replace the best on a strictly bigger count**.

### Brute force

The most direct idea: for each letter `a` to `z`, walk the whole line and count it in both cases, and keep the first letter with the biggest count.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    count = 0
    for c in s:
        if c == letter or c == letter.upper():
            count += 1
    if count > best_count:
        best_letter = letter
        best_count = count
```

This is correct, and the strict `>` already handles the tie. But it reads the line **26 times**. With a count array we read it once.

### Optimal

**Count** (`letterCounts`):

1. Start `cnt[0..25] = 0`.
2. For each `c`: if it is a capital, make it small with `c − 'A' + 'a'`.
3. If it is now a small letter, do `cnt[c − 'a']++`. Anything else is skipped.

**Pick** (`bestIndex`):

1. Start `best = -1`, `bestCount = 0`.
2. For `i` from 0 to 25: if `cnt[i] > bestCount`, set `best = i` and `bestCount = cnt[i]`.
3. Return `best`. It stays `-1` only if every box is 0.

Let's run it by hand on `Dhoni, Dhoni!`, starting from index 0:

- `D` becomes `d`, box 3: `cnt[3] = 1`. Then `h` (box 7), `o` (box 14), `n` (box 13), `i` (box 8): each becomes 1.
- `,` and the space are skipped.
- The second `Dhoni` adds 1 to boxes 3, 7, 14, 13 and 8, so each becomes 2. The `!` is skipped.

Now the pick, from box 0:

- Boxes 0, 1, 2 are 0. Not bigger than `0`.
- Box 3 is 2, bigger than `0`: `best = 3`, `bestCount = 2`.
- Boxes 7, 8, 13 and 14 are also 2, but **not bigger** than 2, so `best` stays 3.

The answer is box 3, which is `'a' + 3 = 'd'`, with count 2: `d 2`.

A wrong turn worth seeing: if we write `cnt[i] >= bestCount`, every later box with the same count replaces the best. On our sample `best` moves to 7, then 8, 13 and 14, and we print `o 2`. Another slip is starting `best = 0`: on a line with no letters it returns box 0, and we print `a 0` instead of `NONE`. **Lesson: the starting value and the comparison sign together encode the empty rule and the tie rule.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do capitals go into the same box as small letters? Yes, we lowercase first.
- Are digits, spaces and signs skipped? Yes, only `'a'..'z'` reaches `cnt`.
- Is the comparison a strict `>`? Yes.
- Does `best` start at `-1`, so `NONE` is possible? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each letter filling its box, then the one moment the best box changes.

[[visual:common-letter-dry-run]]

### What is the time complexity?

Counting is one step per character, and picking is always 26 steps, so the time complexity is `O(n + 26)`, which is `O(n)`.

### What is the space complexity?

`O(1)` extra: 26 boxes and two variables.

### Interesting observations

- Lowercasing first turns 52 possible letters into 26 boxes.
- Scanning boxes in index order means "earliest letter on a tie" is just a strict `>`.
- Splitting the work into "count" and "pick" makes each function easy to test alone.

### Common mistakes

- Counting `M` and `m` in different boxes.
- Using `>=`, so the later letter wins a tie.
- Starting `best` at `0`, so a line with no letters prints `a 0`.
- Printing the capital form of the letter instead of the small form.

### Edge cases our tests check

A line with no letters, a single capital, a 26-way tie, ties between `a` and `z`, signs between `Z` and `a`, letters mixed in both cases, one letter far more common than the rest, and lines of 10^5 characters.

### Interview follow-ups

- "Print the least common letter that appears at least once." Pick with `cnt[i] > 0 && cnt[i] < bestCount`, starting `bestCount` above any possible count.
- "Print every letter with the top count." First find `bestCount`, then walk the boxes again and print every `i` with `cnt[i] == bestCount`.

**Reflection links a new idea to an old one: "most common letter" is the maximum of a count array, and the tie rule is the same strict `>` you met when finding the first maximum of an array.**
