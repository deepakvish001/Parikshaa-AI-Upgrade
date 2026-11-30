## Problem

**Meena has letter tiles, and some tiles show the same letter. Print every distinct word that uses all her tiles, in dictionary order, and then the number of distinct words. Write it as a recursive function `buildArrangements(a, used, cur, out)` on the sorted tiles.**

```text
Input        Output
aab          aab
             aba
             baa
             3
```

The three tiles `a a b` can be put in a row in `3! = 6` ways. But the two `a` tiles look the same, so those 6 rows spell only 3 different words. We print each word once, in dictionary order, and then the count 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask "are two equal letters the same thing or two different things?" before anything else. Here the tiles are different objects, but the **words** they make are what we print. That one sentence decides the whole problem.

Let's break the statement into its **key parts**:

- We use **all** the tiles, every time. A word has exactly `n` letters.
- Two tiles with the same letter are **interchangeable**: swapping them gives the **same** word.
- We print each **distinct** word **once**.
- The words are in **dictionary order**.
- The last line is the **count** of distinct words.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void buildArrangements(const string& a, vector<bool>& used, string& cur, vector<string>& out) {
    // base case: cur has all n letters: save it
    // loop i over the tiles: which tile goes into the next seat?
    //   a used tile cannot go again
    //   an equal tile whose left copy is still free would repeat words: skip it
    //   mark, push a[i], recurse, pop, unmark
}
```

We don't know every line yet. But we know its promise: "**save every distinct way to finish `cur` with the free tiles, in dictionary order.**" The first call is `buildArrangements(a, all false, "", out)`.

### Questions about the input

- Can letters repeat? **Yes.** That is the heart of the problem.
- Is the word sorted? **No.** We sort the tiles ourselves.
- Can every letter be the same? **Yes.** Then there is one word.
- How long is the word? **At most 9.** So `n!` is at most 362,880.
- Can the output be huge? **No.** The statement promises at most 70000 distinct words.

### Questions about the output

- Do equal words print once? **Yes**, once.
- Is the input word itself always in the list? **Yes**: it uses all the tiles.
- Is the count `n!`? **Only** if all letters are different. With repeats it is smaller.
- What is the first line? **The sorted word**, the smallest arrangement.
- What is the last word? **The sorted word reversed**, the largest arrangement.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, write the words by hand, then ask how a program could make each word exactly once.

```text
s = aab   ->  aab / aba / baa / count 3
```

**Why this example?** It is the first sample and the smallest case with a repeat. There are 6 orders of the tiles but only 3 words. Each word is spelled by exactly 2 orders: one where the first `a` tile is on the left, and one where the second `a` tile is on the left.

```text
s = toot  ->  sorted oott  ->  oott / otot / otto / toot / toto / ttoo / count 6
```

**Why this example?** Two letters repeat, each twice. Each word is spelled by `2! · 2! = 4` orders of the tiles, so the count is `4! / 4 = 6`. The input is not sorted, which reminds us to sort first.

```text
s = aaaaaa  ->  aaaaaa / count 1
```

**Why this example?** All tiles are equal. There are `6! = 720` orders, and every one of them is the same word. A good method should find it once and not wander through the other 719.

Some observations:

- The number of distinct words is the **multinomial** `n! / (c1! · c2! · …)`, where `c1, c2, …` are how many times each letter appears. The `n!` counts orders of the tiles; each word is counted `c1! · c2! · …` times, once for every way to shuffle equal tiles among themselves.
- A word is decided by **which letter** sits in each seat. Which **copy** of the letter sits there does not matter.
- So if we fix one rule for the copies, such as "**equal tiles always enter the word from left to right**", every word has exactly one way to be built.
- After sorting, equal tiles sit **side by side**, so "the copy just before me" is simply `a[i − 1]`.

### Brute force

The most direct idea: make every one of the `n!` orders of the tiles, turn each into a word, and put the words into a **set**. A set keeps one copy of each word, so the repeats collapse. Then sort the set and print it.

```python
from itertools import permutations

words = sorted(set("".join(p) for p in permutations(s)))
for w in words:
    print(w)
print(len(words))
```

It is correct. With `n ≤ 9` it even runs in time: `9! = 362,880` orders. But think about what it does with `aaaaaaaaa`: it builds 362,880 rows, every one of them the word `aaaaaaaaa`, and then throws 362,879 away. It also keeps the whole set in memory and needs a sort at the end. The real lesson of this problem is to **never build a repeat at all**, so let's learn that.

A note on speed: at these limits no method can be slow enough to fail, because the output itself is bounded by 70000 lines. The tests are about **correctness**: repeats, lost words, order and the count. The method we build is the one that keeps working when the counts are not printed but used, for example inside a bigger search.

### Optimal

Start from the plain permutation search with a `used[]` array, the one from the lesson. Each level fills the **next seat**. The loop tries every free tile in that seat:

```python
def build(cur):
    if len(cur) == n:
        save(cur)
        return
    for i in range(n):
        if used[i]:
            continue
        used[i] = True
        cur.append(a[i])
        build(cur)
        cur.pop()
        used[i] = False
```

On `a a b` (call the two `a` tiles `a0` and `a1`) this tree has 6 leaves:

```text
                         [ ]
           a0 /           | a1            \ b
          [a]            [a]              [b]
       a1 / \ b       a0 / \ b         a0 / \ a1
     [aa]  [ab]     [aa]  [ab]       [ba]  [ba]
      |b    |a1      |b    |a0        |a1   |a0
    aab    aba     aab    aba        baa   baa
```

Every word appears **twice**. Look at where the repeats start: at the top, `a0` and `a1` are both tried in seat 0, and the two subtrees below them are mirror images. At the bottom right, under `b`, `a0` and `a1` are both tried in seat 1. A repeat is born **whenever two equal tiles are both tried in the same seat**.

So we add one rule: **equal tiles must enter the word from left to right.** Tile `a1` may be placed only after `a0` is already in the word. In code, with the tiles sorted:

```python
if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
    continue
```

Read it in words: "if the tile just before me has the same letter and it is still **free**, I am not allowed yet; my left twin must go first".

Why does this give **every word exactly once**? Take any word, for example `aba`. In the word, the letter `a` appears twice: in seat 0 and in seat 2. There is exactly one way to build it that follows the rule: the first `a` of the word uses tile `a0`, the second `a` uses tile `a1`. Any other choice puts `a1` before `a0`, which the rule forbids. So each word has **one** allowed path in the tree: never zero, never two.

Why does the check need `used[i − 1]`? Because "equal to the tile before me" alone is not a reason to skip. When `a0` is already in the word, `a1` is the **next copy** of `a`, and it must be allowed: that is how `aab` gets its second `a`. Only when `a0` is still free would placing `a1` jump the queue.

Why are the words in **dictionary order** without any sort at the end? Look at one seat. By the rule, the copies of a letter that are already used are always the leftmost ones of their run. So among the free copies of a letter, only the **first** free one passes the check; all later free copies have a free left twin and are skipped. That means each **distinct** letter is tried **once** in this seat, and since the tiles are sorted and `i` goes up, the letters are tried in **increasing** order. Every word with a smaller letter in this seat is finished before any word with a bigger letter. Apply that seat by seat: that is dictionary order.

Here is the whole function, with the four parts of the plan:

- **Promise.** `build(used, cur)` saves every distinct way to finish `cur` with the free tiles, in dictionary order.
- **Base case.** `cur` has `n` letters: it is a word. Save it and return.
- **Trust.** For each allowed tile: mark it, push its letter, trust `build` to finish every word that starts with `cur + a[i]`, then pop and unmark.
- **Skip.** A used tile is skipped. An equal tile whose left twin is free is skipped.

```python
def build_arrangements(a, used, cur, out):
    if len(cur) == len(a):
        out.append("".join(cur))
        return
    for i in range(len(a)):
        if used[i]:
            continue
        if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
            continue
        used[i] = True
        cur.append(a[i])
        build_arrangements(a, used, cur, out)
        cur.pop()
        used[i] = False
```

Let's run it by hand on the first sample, sorted `a = a a b` (tiles 0, 1, 2), starting with all tiles free and `cur = []`. Here is the whole tree it visits:

```text
build  cur = []
├── i=0 (a): build  cur = [a]          used = T F F
│   ├── i=0: used, continue
│   ├── i=1 (a): a[1] == a[0] but tile 0 is used: allowed
│   │   build  cur = [a, a]             used = T T F
│   │   └── i=2 (b): build  cur = [a, a, b]   full: save "aab"
│   └── i=2 (b): build  cur = [a, b]    used = T F T
│       └── i=1 (a): tile 0 is used: allowed
│           build  cur = [a, b, a]      full: save "aba"
├── i=1 (a): a[1] == a[0] and tile 0 is free: skip
└── i=2 (b): build  cur = [b]           used = F F T
    ├── i=0 (a): build  cur = [b, a]    used = T F T
    │   └── i=1 (a): tile 0 is used: allowed
    │       build  cur = [b, a, a]      full: save "baa"
    └── i=1 (a): a[1] == a[0] and tile 0 is free: skip
```

Now the frames step by step:

1. The first call has seat 0 to fill. `i = 0`: tile 0 is free and has no left twin. Mark it, push `a`, call.
2. Seat 1. `i = 0` is used. `i = 1`: its letter equals tile 0's, but tile 0 is **used**, so tile 1 is the next copy of `a`. Allowed. Mark, push, call.
3. Seat 2. Only tile 2 is free. Push `b`, call. `cur` is full: save `aab`. Return; the caller pops `b` and unmarks tile 2.
4. Back in seat 2: no more tiles. Return; pop the second `a`, unmark tile 1.
5. Back in seat 1: `i = 2`, push `b`, call. Seat 2: tile 1 is free, and tile 0 is used, so it is allowed. Save `aba`.
6. Back to seat 0. `i = 1`: tile 1 equals tile 0, and tile 0 is now **free** again. Skip. Placing tile 1 first would build `aab` and `aba` a second time.
7. `i = 2`: push `b`. In seat 1, tile 0 goes in, then tile 1 in seat 2: save `baa`. Back in seat 1, `i = 1`: tile 0 is free again, so skip.

The output is `aab`, `aba`, `baa`, and the count 3. The search made **9 calls**. The plain search without the skip makes 16 calls and saves 6 words.

> **Note:** Compare step 2 and step 6. Both look at tile 1 right after tile 0, both with the same letter. In step 2 tile 0 is **in the word**, so tile 1 is a new copy and must be allowed. In step 6 tile 0 is **free**, so tile 1 would jump ahead of its twin and must be skipped. The `used[i − 1]` part of the check is exactly this difference.

For the second sample, `toot` sorted to `o o t t`, the same rules give `oott`, `otot`, `otto`, `toot`, `toto`, `ttoo`: 6 words in **19** calls. The plain search makes 65 calls and 24 leaves. For `aaaaaa` the difference is huge: our search makes just **7** calls, walking straight down one path, while the plain search makes 1957 calls to print the same word 720 times.

Let's look closer at the top two levels of `o o t t` (tiles 0 to 3), because they show the skip working on two different letters at once:

```text
seat 0:  i=0 (o) allowed    i=1 (o) skip: tile 0 free    i=2 (t) allowed    i=3 (t) skip: tile 2 free
after o, seat 1:  i=1 (o) allowed: tile 0 used    i=2 (t) allowed    i=3 (t) skip: tile 2 free
after t, seat 1:  i=0 (o) allowed    i=1 (o) skip: tile 0 free    i=3 (t) allowed: tile 2 used
```

In seat 0, only two tiles pass: the first `o` and the first `t`. That is one try per **distinct letter**, which is exactly what we want: the word starts with `o` or with `t`, and nothing else. After `o`, seat 1 again has two distinct letters to try, `o` and `t`, and again exactly one tile for each passes. After `t`, the same. So the tree has 2 children at the top, 2 at the next level, and so on, until a letter runs out. Count the leaves under `o`: the rest `o t t` has `3! / 2! = 3` words; under `t`, the rest `o o t` also has 3. Together, 6.

This also gives a second way to see why the count is right. Let `W(c)` be the number of words for the letter counts `c`. The first seat takes each distinct letter `x` once, and the rest of the word is a word on the counts with one `x` fewer. So `W(c)` is the sum of `W(c − x)` over the distinct letters `x`. That is exactly the shape of our recursion: one branch per distinct letter. For `o o t t`: `W(oott) = W(ott) + W(oot) = 3 + 3 = 6`.

How deep does the stack get? One frame per seat, plus the frame that saves: at most `n + 1 = 10` frames, each holding only `i` and a few references. That is tiny for every language, so we need no special stack settings here.

Let's also check the count. We do not need a formula in the code: the count is just the number of saved words. But the formula is a good sanity check: `aab` has `3! / 2! = 3`, `toot` has `4! / (2! · 2!) = 6`, `banana` has `6! / (3! · 2! · 1!) = 60`.

**A curious twin rule.** Some people write the check with `used[i − 1]` instead of `not used[i − 1]`:

```python
if i > 0 and a[i] == a[i - 1] and used[i - 1]:
    continue
```

Surprisingly, this is also **correct**. It forces the opposite order: equal tiles must enter from **right to left**. Every word still has exactly one allowed path. But it is much **slower**. With this rule the search happily puts `a0` into seat 0 while `a1` is free, and only finds out deep down that `a1` can now never be placed, because its left twin is already used. Those dead branches cost time: for `aaaaaa` it makes 210 calls instead of 7. Prefer `not used[i − 1]`: it stops a bad branch at its very first step.

Now some wrong turns worth seeing.

**Wrong turn 1: no skip at all.** The code sorts and uses `used[]`, but has no duplicate check. For `aab` it prints `aab` twice, `aba` twice and `baa` twice, and the count 6. **Lesson: `used[]` stops a tile from being used twice; it does not stop two equal tiles from making the same word. Those are two different problems.**

**Wrong turn 2: skip without asking about `used`.**

```python
if i > 0 and a[i] == a[i - 1]:
    continue
```

It looks tidier, and it does remove repeats. But it skips tile 1 even in step 2, when tile 0 is already in the word. So the second `a` can **never** be placed. For `aab`, the only full word would need it, so nothing is saved at all, and the count is 0. **Lesson: a duplicate is only a duplicate when its twin is still free. Say the condition in words before you write it.**

**Wrong turn 3: the swap method.** The lesson showed a second way to make permutations: swap tile `i` into seat `pos`, recurse on `pos + 1`, swap back. With a small "seen" set in each seat to skip a letter that was already tried there, it does print every distinct word exactly once:

```cpp
set<char> seen;
for (int i = pos; i < n; i++) {
    if (seen.count(s[i])) continue;
    seen.insert(s[i]);
    swap(s[pos], s[i]);
    permuteBySwap(s, pos + 1, out);
    swap(s[pos], s[i]);
}
```

But for `abc` it prints `abc acb bac bca cba cab`: after `swap(s[0], s[2])` the tail is `b a`, not `a b`, so `cba` comes before `cab`. **Lesson: the swap method changes the order of the tiles that are left, so it does not give dictionary order. When the order matters, use `used[]` on sorted tiles.**

**Wrong turn 4: count by `n!`.** The words are right, but the last line prints `n!` because "`n` tiles can be arranged in `n!` ways". For `aab` that prints 6. **Lesson: `n!` counts orders of tiles. With repeats, divide by `c!` for each letter, or simply count the lines you printed.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the tiles before the first call? Yes.
- Is the base case "`cur` has `n` letters", and does it **return** after saving? Yes.
- Does the loop start at `i = 0` every time (not at some `start`)? Yes: a permutation can put any free tile in any seat.
- Is a used tile skipped first? Yes.
- Is the duplicate check `i > 0 && a[i] == a[i − 1] && !used[i − 1]`? Yes, with the `!`.
- After the call, do we **pop** and **unmark**? Yes, every mark has its unmark.
- Do we print the count after the words? Yes.

A few language notes. In C++, `used`, `cur` and `out` are passed by reference, so the whole search shares one `cur` string and pushes and pops letters on it; `out.push_back(cur)` copies the word, which is what we want. In Java, `cur` is one `StringBuilder`; we pop with `cur.setLength(cur.length() - 1)` and append each finished word straight to the output `StringBuilder`, with a counter for the last line. In C, `cur` is a `char` array with its length passed down as `len`, so "pop" happens by itself when a call returns; we only reset `used[i]`. We also give `stdout` a big buffer, because up to 70000 lines are printed. In Python and JavaScript, `cur` is a list, and we join it into a string at the base case.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each save when the word is full, and each skip of an equal tile whose left twin is still free.

[[visual:arrangements-dry-run]]

### What is the time complexity?

Every call of our search is a **distinct prefix** of some word: the letters in the first few seats. Every distinct prefix can be finished to at least one word, so for each length there are at most `W` of them, where `W` is the number of distinct words. That gives at most `(n + 1) · W` calls, and each call loops over `n` tiles. So the time complexity is `O(n² · W)`. In practice it is closer to `e · W` calls (about 2.7 per word) when the letters are all different, and far fewer when they repeat a lot. With `W ≤ 70000` and `n ≤ 9`, this is a few million steps at most.

### What is the space complexity?

The stack is at most `n + 1` frames deep, and `used` and `cur` hold `n` entries each: `O(n)`. The output is `W` words of `n` letters. Unlike the brute force, we never keep a set of all `n!` orders.

### Interesting observations

- The count is the multinomial `n! / (c1! · c2! · …)`. Our search proves it: each word is one path, and the plain search had `c1! · c2! · …` paths for each word.
- The skip rule is the same idea as in subsets with duplicates, seen from another side. There we skipped an equal value **at the same level** (`i > start`). Here there is no `start`, so we ask the `used` array instead: "is my twin already placed?"
- Sorting does two jobs: it puts twins side by side, so `a[i − 1]` is the twin, and it makes the loop try letters in increasing order, so the output is sorted for free.
- The first word is the sorted string and the last is the sorted string reversed. The next lesson problems, the `k`-th arrangement and the rank, jump straight to any word in this list without making the others.
- A quick self-test before you submit: run your code on `aab`, `abc` and `aaa`. You should see 3, 6 and 1 words. If `aab` gives 6, the skip is missing. If it gives 0, the skip ignores `used`. If `abc` prints `cba` before `cab`, you used swaps. These three tiny inputs catch every wrong turn above.
- The output size is the real limit here. Nine different letters would give 362,880 words, about 3.6 MB of text, which no judge would accept. That is why the statement caps the number of words, and why the search does not need any extra speed tricks.

### Common mistakes

- No duplicate check, so words repeat.
- Writing `a[i] == a[i − 1]` without `!used[i − 1]`, so words with a repeated letter are lost.
- Forgetting to sort, so twins are not side by side and the check misses them.
- Forgetting to unmark `used[i]` after the call, so later branches think a tile is taken.
- Using the swap method when dictionary order is needed.
- Printing `n!` as the count.
- In Java, saving the `StringBuilder` itself in a list instead of `cur.toString()`: every saved word changes later.

### Edge cases our tests check

One tile; two equal tiles; two different tiles in the wrong order; nine equal tiles (one word); eight different tiles (40320 words); nine tiles in three groups; eight equal tiles and one single; `abc`, where the swap method prints the wrong order; three equal tiles and one single; two pairs in unsorted order; input in decreasing order; `banana`; and `abcdefggg`, the biggest output, 60480 words.

### Interview follow-ups

- "Only print the **count**." Use the multinomial formula with factorials; no search at all.
- "Print the arrangements in **decreasing** order." Loop `i` from `n − 1` down to 0; the same skip rule works if the twin is `a[i + 1]`.
- "Print only the words where no two equal letters are **neighbours**." Keep the search, and before placing a tile, check that its letter differs from the last letter of `cur`. That is pruning: it stops a bad branch at once.
- "Find the **next** word after a given one without listing all." That is the next-permutation idea of this chapter, and it handles repeats too if you use `>=` and `<=` in the scans.
- "The tiles are **numbers**, not letters." Nothing changes: sort and compare with `==`.

**Reflection links a new idea to an old one: a repeat is born whenever two equal choices are tried in the same place; in subsets we stopped it with `i > start`, in permutations we stop it with "my twin must go first", and both work only because sorting puts the twins side by side.**
