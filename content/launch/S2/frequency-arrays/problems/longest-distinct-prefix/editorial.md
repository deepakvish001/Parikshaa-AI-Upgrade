## Problem

**We get a list of `n` song codes, each from `1` to `1000000`. Starting from the first song, we play the songs in order and stop just before the first song that was already played. We must return how many songs are played, inside a function `longestDistinctPrefix(a)`.**

```text
Input                Output
8                    5
4 9 2 7 5 9 1 3
```

The songs `4 9 2 7 5` are all new. The 6th song is `9`, and `9` was the 2nd song. So `5` songs are played.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two small answers, "where does the part start?" and "how far back can a repeat be?", decide the whole method.

Let's break the statement into its **key parts**:

- We get `n` **song codes** in the order of the list. Codes can repeat.
- The played part always **starts at the first song**. We never start later, and we never skip a song. A part that starts at the first element is called a **prefix**.
- The prefix ends just **before** the first song that was already played. That repeated song is **not** played, so it is not counted.
- A repeat can be **far back**. In `1 2 3 1`, the 4th song repeats the 1st, with two other songs between them.
- If no song ever repeats, the whole list is played, and the answer is `n`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int longestDistinctPrefix(const vector<int>& a) {
    // walk the songs from index 0
    // stop at the first song that was played before
    return length;
}
```

We don't know the body yet. But we know what goes in (the codes, in order), what comes out (one count), and that the work is **one walk from the start that may stop early**.

### Questions about the list

- Can it be empty? **No**. There is at least 1 song.
- How long can it be? **Up to 10^5 songs.**
- Is it sorted? **No**. The order of the list is the order of playing, and it matters.
- Can codes repeat? **Yes**. That is the whole point.

### Questions about each code

- Can a code be `0` or negative? **No**. Codes start at `1`.
- What is the biggest code? **1000000.** Small enough to have one box per code.

> **Note:** These questions are short, but each answer can change the method. If codes went up to `10^9`, one box per code would be impossible, and we would need hashing, which comes in stage S3.

### Questions about the output

- One number: the count of songs played.
- What is the smallest answer? **1**. The first song can never be a repeat, because nothing was played before it.
- What is the biggest answer? **`n`**, when no song repeats.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one we find the first song that was already played, by eye.

```text
songs 5 5
answer 1
```

**Why this example?** It is the smallest list with a repeat. The 2nd song repeats the 1st right away, so only `1` song is played. It also shows that the answer is never `0`.

```text
songs 4 9 2 7 5 9 1 3
answer 5
```

**Why this example?** It is random-looking, and the repeat is **far back**: the 6th song `9` matches the 2nd song, with three songs between them. No two neighbours are equal. A method that only compares a song with the song just before it will walk right past this repeat.

```text
songs 9 8 7 6 5
answer 5
```

**Why this example?** Nothing repeats. The walk reaches the end of the list without stopping, and the answer must be `n`, not `0`.

```text
songs 1 2 3 1 2 3
answer 3
```

**Why this example?** Many songs repeat, but only the **first** repeat matters. The walk stops at the 4th song, and the later repeats of `2` and `3` are never looked at.

We will use the second example, `4 9 2 7 5 9 1 3`, for our hand runs. It has a far repeat, and it has songs after the repeat that must not change the answer.

Some observations:

- The answer depends only on the **first** moment a song comes back. After that moment, the rest of the list does not matter.
- At song `i` (counting from index `0`), the only question is: **was `a[i]` played before, at any index from `0` to `i - 1`?**
- If the first repeat is at index `i`, the songs at indexes `0` to `i - 1` were played. That is exactly `i` songs. So **the index of the first repeat is the answer**.

### Brute force

Let's start from index 0 with the most direct idea: for each song, look back at **every** song before it.

On `4 9 2 7 5 9 1 3`:

- `i = 0`, song `4`: nothing before it. New.
- `i = 1`, song `9`: before it is `4`. New.
- `i = 2`, song `2`: before it are `4 9`. New.
- `i = 3`, song `7`: before it are `4 9 2`. New.
- `i = 4`, song `5`: before it are `4 9 2 7`. New.
- `i = 5`, song `9`: before it are `4 9 2 7 5`, and `9` is there. Stop. Answer `5`.

In code:

```python
def longest_by_looking_back(a):
    for i in range(len(a)):
        for j in range(i):
            if a[j] == a[i]:
                return i
    return len(a)
```

This is correct. But think about a list where nothing repeats. Song `i` looks back at `i` songs, so the total work is `0 + 1 + 2 + ... + (n - 1)`, about `n * n / 2`. With `n = 10^5` that is about `5 * 10^9` checks. Far too slow.

What could be better? Let's think about the boxes of time:

- `O(n log n)` usually means sorting. But sorting would destroy the order of the list, and the order is what this problem is about.
- `O(n + top)` means one walk over the list, plus some work over the possible codes. That is exactly what a **seen array** gives us, and the codes are small enough for it.

> **Note:** Don't decide too early which idea will work. Write down every idea that fits the limits, then try each one on your example.

### Optimal

The brute force keeps asking "was this song played before?" and answers it by searching. A **seen array** answers it at once. Make `top + 1` boxes, where `top` is the biggest code, all set to `0`. When a song is played, set its box to `1`. Now "was song `x` played before?" is just "is `seen[x]` equal to `1`?".

So the walk is: for each `i` from `0`, look at `x = a[i]`.

- If `seen[x]` is `1`, then `x` was played before. Stop, and answer `i`.
- Otherwise, set `seen[x] = 1` and go on.

If the walk ends without stopping, no song repeated, and the answer is `n`.

Let's run it by hand, from index `0`, on `4 9 2 7 5 9 1 3`. Here `top = 9`, so we make 10 boxes, from `0` to `9`.

- `i = 0`, `x = 4`: `seen[4]` is `0`. New. Set `seen[4] = 1`.
- `i = 1`, `x = 9`: `seen[9]` is `0`. New. Set `seen[9] = 1`.
- `i = 2`, `x = 2`: `seen[2]` is `0`. New. Set `seen[2] = 1`.
- `i = 3`, `x = 7`: `seen[7]` is `0`. New. Set `seen[7] = 1`.
- `i = 4`, `x = 5`: `seen[5]` is `0`. New. Set `seen[5] = 1`.
- `i = 5`, `x = 9`: `seen[9]` is `1`. Played before! Stop. Answer `5`.

The boxes at the stop:

```text
v:     0 1 2 3 4 5 6 7 8 9
seen:  0 0 1 0 1 1 0 1 0 1
```

The songs `1` and `3` at the end are never looked at. The answer is `5`, the same as the brute force, but each song cost one look at one box instead of a search.

Why is this always right, and not only on our example? When we reach index `i` without stopping, every song at indexes `0` to `i - 1` has its box set to `1`, and no other box is `1`. So `seen[a[i]]` is `1` exactly when `a[i]` appeared at some index before `i`. The first `i` where that happens is the first repeat, and the songs before it, `i` of them, are the longest prefix with no repeat. If we stopped later, the prefix would contain `a[i]` twice. If we stopped earlier, we would leave out a song that was new.

Now let's look at the wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: checking only the neighbour.** A quick version thinks "a repeat means two equal songs side by side" and writes `if a[i] == a[i - 1]`. On `4 9 2 7 5 9 1 3` no two neighbours are equal, so it walks to the end and answers `8`. **But that is the wrong answer!** The 6th song `9` was played as the 2nd song. "Distinct" means different from **every** earlier song, not just the one before. **Lesson: to remember every earlier song, keep a box for every code, not just the last value.**

**Wrong turn 2: one too late.** Another version finds the repeat at index `i` and returns `i + 1`, thinking "index `i` means `i + 1` songs". On our example it answers `6`. But the 6th song is the repeated one, and it is **not** played. The songs played are at indexes `0` to `i - 1`, and that is `i` songs. **Lesson: at the stop, count what came before the stop, not the stop itself.**

**Wrong turn 3: forgetting the case with no repeat.** A version that sets `answer = 0` and changes it only when a repeat is found prints `0` for `9 8 7 6 5`. The answer there is `5`, the whole list. **Lesson: every way out of the loop needs an answer. When the walk ends without stopping, return `n`.**

Let's recap what we found:

1. Make `seen` of size `top + 1`, all `0`.
2. Walk `i` from `0` to `n - 1`. If `seen[a[i]]` is `1`, return `i`.
3. Otherwise set `seen[a[i]] = 1`.
4. If the walk ends, return `n`.

In pseudocode:

```text
top = largest code
seen = top + 1 boxes of 0
for i = 0 .. n - 1:
    x = a[i]
    if seen[x] == 1: return i
    seen[x] = 1
return n
```

Is it fast enough? Finding `top` is one pass. Making the boxes is about `10^6` steps at most. The walk is at most `n = 10^5` steps, each one look at one box. That is tiny for every language, Python included.

> **Note:** In C, the arrays are made as globals, outside `main`. A global array starts full of zeros, and a big array outside the function does not run out of stack space. In Java and C++, `new int[top + 1]` and `vector<int>(top + 1, 0)` are also filled with zeros.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the seen array size the largest code **+ 1**? Yes, so the song with the biggest code has a box.
- Do we look at `seen[x]` **before** we set it? Yes. If we set it first, every song would look like a repeat.
- At the stop, do we return `i`, not `i + 1`? Yes, the repeated song is not played.
- After the loop, do we return `n`? Yes, the case with no repeat is answered.
- Do we look at earlier songs that are far back? Yes, the box remembers every song, however far back.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walk on the first sample: each new song fills its box, and the walk stops at the first song whose box is already full.

[[visual:distinct-prefix-dry-run]]

### What is the time complexity?

Finding `top` takes `O(n)`. Making the seen array takes `O(top)`. The walk takes at most `O(n)`, one box look per song. In all, the time complexity is `O(n + top)`, about `1.1 * 10^6` steps at most.

### What is the space complexity?

`O(top)` extra for the seen array, about 4 MB of `int` when `top = 1000000`.

### Interesting observations

- The seen array is a count array where we only care whether a box is `0` or not. The moment a box would become `2`, we stop.
- The answer is the **index** of the first repeat. Indexes start at `0` and counts start at `1`, and here that difference works for us: index `i` has exactly `i` songs before it.
- The walk often stops early. In a random list of codes up to `10^6`, the first repeat usually comes after about a thousand songs, so most of the list is never read.
- `first-repeated-roll` asks **which** value repeats first. This problem asks **where** it repeats. The loop is the same; only the returned value changes.

### Common mistakes

- Checking only `a[i - 1]`, which misses a song that comes back after other songs.
- Returning `i + 1` at the stop, which counts the repeated song.
- Starting the answer at `0` and never returning `n`, which prints `0` when nothing repeats.
- Setting `seen[x] = 1` before checking it, so every song looks like a repeat and the answer is always `0`.
- Making `top` boxes instead of `top + 1`, so the song with the biggest code writes outside the array.

### Edge cases our tests check

One song; the codes `1` and `1000000`; every song the same; a repeat of the very first song at the very end; a repeat of the neighbour; no repeat at all, with `n` up to `100000`; long lists where no two neighbours are equal but a far song comes back; and lists where many songs repeat after the first repeat.

### Related problems

- `first-repeated-roll`: the same walk, but it returns the repeated value instead of its index.
- `all-distinct-check`: the same walk, and the question is only "did the walk reach the end?". That is "is the answer `n`?" here.
- `how-many-unique`: counts the full boxes over the **whole** list, not only up to the first repeat.

### Interview follow-ups

- "The codes go up to `10^9`." One box per code is impossible. Use a hash set, which you will meet in stage S3; the walk stays the same.
- "The part may start anywhere, not only at the first song. Find the longest part with no repeat." Now we must slide the start forward when a repeat appears. That is the sliding window idea, which you will learn in stage S4.
- "Answer for many lists, one after another." Clear only the boxes you set, by walking the played songs again, instead of clearing all `10^6` boxes each time.

**Reflection links a new idea to an old one: a seen array turns "was this played before?" into one box look, and the index of the first repeat is the length of the longest prefix with no repeat.**
