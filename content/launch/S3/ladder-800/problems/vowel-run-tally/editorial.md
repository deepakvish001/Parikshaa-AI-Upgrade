## Problem

**For each of `t` words, count the blocks of vowels next to each other (only `a`, `e`, `i`, `o` and `u` are vowels) and find the length of the longest block. Print both numbers on 1 line per word.**

```
Input:
4
rhythm
education
beautiful
queue

Output:
0 0
4 2
3 3
1 4
```

`rhythm` has no vowel at all, because `y` does not count here: 0 blocks, longest 0. `education` splits into the blocks `e`, `u`, `a` and `io`: 4 blocks, and the longest has 2 letters. `beautiful` has `eau`, `i` and `u`. `queue` is `q` followed by 1 block of 4 vowels.

## Understand The Problem

In our own words: we read a word from left to right and mark every vowel. Vowels that touch each other form 1 group, and the group ends at the first consonant or at the end of the word. For each word we report 2 facts: how many groups there are, and how long the longest group is.

The phrases that matter:

- **"The vowels are only `a`, `e`, `i`, `o` and `u`; the letter `y` is not a vowel here."** In English class `y` is sometimes a vowel. Here it is not, and sample 1 checks this with `rhythm`.
- **"cannot be made longer".** A block is a maximal run. In `queue` the letters `ueue` are 1 block of 4, not 4 blocks of 1 and not 2 blocks of 2. The block is as long as the vowels go.
- **"`t` words" and "the total length is at most `2 · 10^5`".** Many short words, or 1 huge word, or anything between. Each letter may be looked at a few times, but our work for 1 word must not grow faster than its length.
- **"A word without vowels has 0 blocks, and its longest block has length 0".** The statement tells us what to print when nothing is found: `0 0`, not an empty line and not `-1`.

Let us also fix what "block" means at the edges of a word. A block can start at the first letter, like the `e` of `education`, and it can end at the last letter, like `ueue` in `queue`. Both are normal blocks. The letter "before" the first letter does not exist, and the letter "after" the last letter does not exist; the statement says "if they exist", so these edges do not stop a block from counting.

### The clue in the statement

Without a topic tag, the clue is in the words **"next to each other"** and **"cannot be made longer"**. Whenever a statement talks about groups of equal or similar things standing side by side, the tool is a **run scan**: walk once from left to right and keep a counter for the run you are in right now. A consonant breaks the run. A vowel extends it.

The second clue is **"`t` words"**, 1 per line, with a limit on the total length. That is the multi-test shape of Codeforces. It tells us 2 things. First, the solution must be linear in the total length, so no word may be scanned again and again. Second, every counter we keep belongs to 1 word, and the next word must start from a clean slate. That second point is the whole difficulty of this problem.

> **Note:** "next to each other", "consecutive", "in a row" and "cannot be made longer" are the words that point to a run scan with 1 current-run counter.

## Coming Up With The Solution

We work 4 small examples by hand. Each one is chosen to make 1 rule visible.

**Example 1:** `education`.

**Why this example?** It has blocks of length 1 and 2, a block at the very first letter, and consonants between them. Walk it: `e` is a vowel, the run was 0, so a new block starts; run = 1, blocks = 1, longest = 1. `d` is a consonant: run = 0. `u`: new block; run = 1, blocks = 2. `c`: run = 0. `a`: new block, blocks = 3. `t`: run = 0. `i`: new block, blocks = 4, run = 1. `o`: still a vowel, so the run grows to 2, and longest becomes 2; no new block, because the run was not 0. `n`: run = 0. Result: `4 2`.

The rule hidden in this walk: **a new block starts exactly when we see a vowel while the run is 0.** We never have to look back at the previous letter; the run counter remembers it for us.

**Example 2:** `banana`.

**Why this example?** The last block, the final `a`, ends the word. There is no consonant after it. If our code finishes a block only when a consonant arrives, it never finishes this one. With the rule from Example 1 this is not a problem: we count the block when it starts, and we update the longest run on every vowel. So `banana` gives 3 blocks, longest 1, and nothing is lost at the end.

**Example 3:** the word `a` alone.

**Why this example?** It is the smallest word with a vowel. The block starts at the first letter and ends at the last letter, which is the same letter. The answer is `1 1`. A program that only closes blocks at consonants prints `0 0` here.

**Example 4:** 2 words, `idea` and then `oak`.

**Why this example?** This is the case the samples avoid. `idea` ends with the block `ea`, so when we finish `idea`, the run counter is 2. `oak` starts with the vowel `o`. If the run counter is not set back to 0 between the words, the `o` of `oak` sees a run of 2, thinks it is continuing the block `ea` of `idea`, and does not start a new block. Worse, the run grows to 3, then 4 with `a`, so the longest block of `oak` comes out as 4. The correct answer for `oak` is `1 2`: 1 block, `oa`, of length 2. With the leftover run we would print `0 4`.

So the plan for each word:

```
run = 0, blocks = 0, longest = 0       (for EVERY word)
for each letter c:
    if c is a vowel:
        run = run + 1
        if run == 1: blocks = blocks + 1
        longest = max(longest, run)
    else:
        run = 0
print blocks, longest
```

### Brute force

The brute force does not keep a running counter. It looks for every place where a block starts: a vowel at position `i` such that `i` is the first position, or the letter at `i - 1` is not a vowel. From there it walks right while the letters are vowels and stores the length.

```
lengths = empty list
for i in 0 .. |s| - 1:
    if s[i] is a vowel and (i == 0 or s[i - 1] is not a vowel):
        j = i
        while j < |s| and s[j] is a vowel: j = j + 1
        add j - i to lengths
print size of lengths, max of lengths (0 if empty)
```

It is correct because it follows the definition of a block exactly: a block starts where the letter before it is not a vowel, and it ends where the vowels stop. Each letter is visited at most twice, once by the outer loop and once inside 1 block, so it is even fast. But it keeps a list of lengths, and it has 2 loops where 1 is enough. More importantly for us, it has no counter that lives across words: `lengths` is a new list for every word. That makes it a good judge for the stress test.

### Optimal

The optimal solution is the plan above. Let us prove that it counts correctly.

**Claim:** at any moment, `run` equals the number of vowels directly to the left of the current position, up to and including the current letter, without a consonant in between.

- At the start of a word, nothing is to the left, so `run = 0` is right.
- A vowel extends that stretch by 1, so `run + 1` is right.
- A consonant ends the stretch, so `run = 0` is right.

From the claim, `run == 1` after a vowel means "the letter before this vowel is not a vowel, or there is no letter before it". That is exactly the definition of a block start. So `blocks` counts block starts, which is the number of blocks. And every block reaches its full length at its last vowel, where `run` equals that length, so `longest = max(longest, run)` sees every block's full length.

The proof has 1 condition hidden in its first bullet: **at the start of a word, `run = 0`.** If the code skips that, the first bullet is false, and the whole proof falls apart for the first block of the word. That is not a detail of style. It is the first step of the proof.

**The tempting wrong turn.** In C++ many people declare their counters once, at the top of the program, as globals, because the template has a place for globals. The loop then looks like this:

```
int cur = 0;            // global, set once
...
while (t--) {
    cin >> s;
    int blocks = 0, best = 0;
    for (char c : s) { ... cur++ or cur = 0 ... }
}
```

`blocks` and `best` are fine: they live inside the loop. But `cur` is set to 0 only when a consonant comes. You run sample 1: `rhythm` ends with `m`, `education` ends with `n`, `beautiful` ends with `l`, and `queue` is the last word. You run sample 2: `a` ends with a vowel, but the next word `banana` starts with `b`, which resets `cur` before any vowel; `banana` ends with `a`, and the next word `cooperation` starts with `c`. Both samples pass. **But this gives the wrong answer!** On `idea` followed by `oak` it prints `0 4` for `oak` instead of `1 2`, exactly as Example 4 showed. The hidden tests have many pairs of words where 1 ends and the next starts with a vowel.

The same story repeats in Java with a `static int best` field. It is set once, when the class loads. Inside the loop `blocks` and `cur` are local and fresh, but `best` keeps the largest run ever seen. In both samples the longest block never gets shorter from 1 word to the next: 0, 2, 3, 4 in sample 1, and 1, 1, 2 in sample 2. So the bug is invisible. Give it `aaaa` and then `ab`, and it prints `1 4` for `ab`.

> **Note:** A variable that belongs to 1 test case should be declared inside the test-case loop. Then the language itself sets it back for you, and you cannot forget.

## Writing The Solution

A checklist from the statement, before typing:

- Are `run`, `blocks` and `longest` declared inside the loop over words, so each word starts from 0?
- Is the vowel test exactly `a`, `e`, `i`, `o` and `u`, without `y`?
- Is a block counted when it starts, so a block at the end of a word is not lost?
- Is the answer `0 0` for a word without vowels?
- Do we print 1 line per word, with 1 space between the 2 numbers?

For input, C++ reads each word with `cin >> s`, which skips the line breaks for us. Java reads each line with `BufferedReader.readLine()`; a word can be `2 · 10^5` letters long, and `readLine` handles that without trouble. Python reads all tokens at once with `sys.stdin.read().split()`. All versions build the output in 1 string and print it once.

[[code-tabs]]

In all 5 versions, the 3 counters are declared on the line right after the word is read. That position is the fix. In C, which has no string type, the word goes into 1 big buffer of `2 · 10^5 + 5` characters that is reused for every word; the buffer is reused, but the counters are not.

## Testing / Reflection

Let us watch the code on sample 2: `a`, `banana` and `cooperation`.

[[visual:vowel-run-dry-run]]

The `a` starts block 1 at position 1, and the word ends: `1 1`. In `banana` the vowels at positions 2, 4 and 6 each start a new block, because a consonant stands before each one: `3 1`. In `cooperation` the blocks start at positions 2, 5, 7 and 9; the `oo` and the `io` have length 2: `4 2`. After every word the counters start again from 0.

Now the tests that the samples miss. Each one is aimed at 1 mistake:

- `idea` then `oak`: the expected output is `2 2` and `1 2`. The global-run program prints `0 4` for the second line.
- `aaaa`, `ab`, `b`: the expected output is `1 4`, `1 1` and `0 0`. The static-best program prints `1 4`, `1 4` and `0 4`.
- `u`, `o`, `i`, `e`: 4 words of 1 vowel each, every one ending and starting with a vowel. The expected answer is `1 1` 4 times.
- `abababa`: vowels at both ends; `4 1`.
- `yoyoyo`: `y` sits between the vowels and splits them; `3 1`.
- 1 word of `2 · 10^5` letters, and `10^4` words of 1 letter. These check speed and the output size.

Then the stress test: the brute force against our solution on many small random word lists, where about half of the letters are vowels, so blocks at the ends of words are very common.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the global-run program as `./sol`, the loop stopped on the first seed: in a list of 50 random words, some word ends with a vowel and the next starts with one almost every time.

**Time complexity:** O(|s|) per word, O(total length) for the whole input: each letter is looked at once.

**Space complexity:** O(1) besides the word itself: 3 counters.

Interesting observations:

- **Count a block when it starts, not when it ends.** The start is seen at a vowel; the end may be the end of the word, where no letter comes to announce it.
- **The current-run counter replaces looking back.** We never test `s[i - 1]`, so there is no index `-1` to worry about at the first letter.
- **The samples are not random.** In both samples no word ends with a vowel right before a word that starts with one, and the longest block never shrinks. That is why both reset bugs pass them.

Common mistakes:

- Declaring the run counter outside the loop over words.
- Declaring the longest-run counter as a global or `static` field.
- Finishing a block only when a consonant comes, which loses the last block.
- Treating `y` as a vowel.
- Printing nothing, or `-1`, for a word without vowels.

The trap this problem trains: **a counter that is not reset between test cases.** A variable that belongs to 1 word, such as the current run or the best run, keeps its value from the previous word. It only matters when the previous word leaves something behind, like a final vowel or a larger best, so the samples often pass and the hidden tests fail with WA. Before every submit, look at each variable your loop body uses and ask: is it born inside the test-case loop? If not, set it back to 0 as the first thing in the loop, or better, move its declaration there.

> **Note:** In C++ and Java, a global or `static` variable is set only once, when the program starts. The test-case loop runs `t` times, but the declaration line outside it runs once.

Related problems: `neighbour-equal-count` in this chapter (another left-to-right scan over neighbours, where a counter must start fresh for each test) and `many-tests-light-reset` in the chapter on reading CP statements (the same reset trap with a big array).

Interview follow-ups:

- **What if `y` counts as a vowel when it is not next to another vowel?** Then decide `y` from its 2 neighbours before the scan, mark each letter as vowel or not in a small array, and run the same scan on the marks.
- **What if we want the position where the longest block starts?** Store `i - run + 1` whenever `run` becomes larger than `longest`. Use `>` and not `>=`, so the first longest block wins.
- **What if the word were written around a circle, so the last letter touches the first?** If the whole word is vowels, there is 1 block of length `|s|`. Otherwise rotate the word so that it starts right after a consonant, and run the same scan.
- **What if we must count the blocks of length exactly `k`?** We cannot decide that when a block starts, because we do not know its length yet. So we also handle the end of a block: when a consonant comes and `run` was `k`, add 1, and after the loop check `run` once more for the block that ends the word. This is exactly the place where the "lost last block" bug comes back, so the check after the loop is not optional.
- **What if there are `q` questions, each asking about a part of the word from position `l` to position `r`?** Then 1 scan per question is too slow when `q` is large. We would first mark where every block starts and keep prefix counts of block starts, and take care of a block that is cut by the left border `l`.

**Declare every per-test counter inside the test-case loop, and count a block when it starts: then neither a vowel at the end of a word nor the word before it can fool you.**
