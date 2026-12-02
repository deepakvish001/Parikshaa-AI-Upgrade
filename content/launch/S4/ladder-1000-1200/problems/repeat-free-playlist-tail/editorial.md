## Problem

**A playlist `a[1..n]` may only be shortened from the start. Find the smallest `k` such that after removing `a[1..k]`, no song appears twice in `a[k + 1..n]`. Answer `t` playlists.**

```
Input:
2
7
3 1 4 1 5 9 2
4
7 7 7 7

Output:
2
3
```

In the first playlist the song 1 is at places 2 and 4. If we remove only the first song, both 1s are still there. If we remove the first 2 songs, the show plays `4 1 5 9 2`, all different. So `k = 2`. In the second playlist every song is 7, so only the last 7 can stay, and `k = 3`.

## Understand The Problem

Let's not jump to code. Let's first look at what is left after a removal.

Removing `a[1..k]` leaves `a[k + 1..n]`: a **piece that always ends at the last song**. Such a piece is called a **suffix**. So the question is: **which is the longest suffix with no song twice?** If that suffix starts at place `k + 1`, the answer is `k`.

Why "longest suffix" and "smallest `k`" are the same: a smaller `k` keeps more songs, so it keeps a longer suffix. We want to keep as much as possible, so we want the longest suffix that is still good.

A key property: **if a suffix has no repeat, every shorter suffix has no repeat either.** A shorter suffix is just the same songs with some removed from its front, and removing songs can never create a repeat. So the good suffixes are "all suffixes from some place onward", and there is one boundary to find.

The shape of the solution, before we know it:

```
read a -> find the longest suffix with all songs different -> print n minus its length
```

### Questions about the input

- How many playlists? **Up to 10^4,** with at most 2 · 10^5 songs in all.
- How big are song numbers? **From 1 to 10^9.** They are labels: we only compare them for equality, never add them. So we cannot use them as indexes into an array of size 10^9; we need a set.
- Can a playlist have 1 song? **Yes.** Then nothing repeats and the answer is 0.

### Questions about the output

- Is there always an answer? **Yes.** Keeping only the last song always works, so `k ≤ n - 1`.
- Can it be 0? **Yes,** when no song repeats.
- Is it the number of repeated songs? **No,** and this is the main trap. Only songs at the front can be removed, so 1 clash near the end can force out almost everything.

> **Note:** "You may only remove from the front" (or "only from the end") turns a question about any subset into a question about suffixes (or prefixes). Say out loud what is left after the operation; here it is always a suffix.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `3 1 4 1 5 9 2` → 2.

**Why this example?** It has exactly 1 repeated song, 1, and the answer is "remove up to the first copy". It is the case where a quick idea and the right idea agree, so it is a good place to start but not to stop.

**Example 2:** `5 2 5 2 5 2` → 4.

**Why this example?** 2 songs take turns. The last 2 songs `5 2` are fine, but `2 5 2` has 2 twice. So only 2 songs can stay, and 4 must go. Counting "how many songs are extra" gives 6 - 2 = 4 here too, so this one does not yet show the difference.

**Example 3:** `6 1 6 2 2` → 4.

**Why this example?** The last 2 songs are equal. So even the suffix of length 2 is bad, and only the very last song can stay: 4 go. But only 2 songs are "extra" (there are 3 different songs in 5). A solution that prints `n - distinct` says 2. It also breaks "remove up to the first song that repeats": the first such song is the 6 at place 1, and removing it leaves `1 6 2 2`, still with 2 twice.

Let's start from index 0 on Example 1 but read it backwards, from the last song, because that is where every suffix ends:

- index 6, song 2: new. Kept so far: {2}.
- index 5, song 9: new. Kept: {2, 9}.
- index 4, song 5: new. Kept: {2, 9, 5}.
- index 3, song 1: new. Kept: {2, 9, 5, 1}.
- index 2, song 4: new. Kept: {2, 9, 5, 1, 4}.
- index 1, song 1: **already kept.** The suffix cannot grow to include index 1. So indexes 0 and 1 must go: `k = 2`.

Observations:

- **What stays is a suffix,** and the good suffixes are exactly those from some place onward.
- **Reading from the end, the suffix grows 1 song at a time,** and it must stop at the first song that is already in it.
- **We need a fast "is this song already kept?"** That is the job of a hash set (or a tree set).
- **Song numbers are up to 10^9,** so an array indexed by the song number would be far too big.

### Brute force

The plain way tries every `k` from 0 upward and checks whether the rest has a repeat.

```
for k = 0, 1, 2, ...:
    if the songs a[k+1..n] are all different: print k, stop
```

Checking "all different" for the rest can be done with a set in O(n - k). This is clearly correct: it returns the first `k` that works, which is the smallest.

How slow is it? In the worst case, like `1 2 3 ... (n-1) (n-1)`, every `k` up to `n - 1` fails, so we do `n + (n - 1) + ... + 1`, about `n^2 / 2` steps. For `n = 2 · 10^5` that is **2 · 10^10** steps. Even in C++ that is far beyond 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** When the brute force tries `k = 0, 1, 2, ...` and the check gets **easier** as `k` grows (a shorter suffix is more likely to be good), there is often a way to find the boundary in 1 pass from the other side. Try walking from the end that every candidate shares.

### Optimal

Every candidate suffix ends at the last song. So start there and grow the suffix to the left, 1 song at a time, keeping its songs in a set:

```
kept = empty set
k = 0
for i = n-1 down to 0:          (0-based)
    if a[i] in kept:
        k = i + 1               (a[0..i] must go: i + 1 songs)
        stop
    add a[i] to kept
print k
```

If the loop never stops, every song is different, and `k` stays 0.

Why `i + 1`? In 0-based indexes, the suffix that stays is `a[i + 1..n - 1]`. The songs removed are `a[0..i]`, which is `i + 1` songs. In 1-based terms the clash is at place `i + 1`, and the songs at places 1 to `i + 1` go. Both views give `i + 1`.

Why is it correct? When the loop reaches index `i` and `a[i]` is new, the suffix `a[i..n - 1]` has no repeat: it is the previous good suffix plus 1 new song. When `a[i]` is already in the set, the suffix `a[i..n - 1]` has `a[i]` twice, so it is bad, and so is every longer suffix (they all contain it). So `a[i + 1..n - 1]` is the longest good suffix, and `k = i + 1`.

Let's walk Example 3, `6 1 6 2 2`:

- index 4, song 2: new. Kept {2}.
- index 3, song 2: already kept. `k = 3 + 1 = 4`. Stop.

We print 4. Notice how fast the loop stopped: it never even looked at the 6s. The pair of 6s does not matter, because the clash of the 2s already forces everything before index 4 out.

And Example 2, `5 2 5 2 5 2`:

- index 5, song 2: new. Kept {2}.
- index 4, song 5: new. Kept {2, 5}.
- index 3, song 2: already kept. `k = 4`.

We print 4.

One more run, on `1 2 1 2`, the case that breaks the quick idea:

- index 3, song 2: new. Kept {2}.
- index 2, song 1: new. Kept {2, 1}.
- index 1, song 2: already kept. `k = 2`.

The suffix `1 2` stays, and the first 2 songs go. Look at which clash stopped the walk: the pair of 2s at indexes 1 and 3, not the pair of 1s at indexes 0 and 2. The pair of 1s starts earlier, so a left-to-right reader sees it first, but the pair of 2s ends at the very end, and that pair is what decides how much must go. Reading from the end meets the deciding clash first by design.

It is also worth checking the loop on a playlist with no repeat at all, like `8 7 6 5`. The walk adds 5, 6, 7 and 8, the loop ends without a `break`, and `k` keeps its starting value 0. That is why `k` must start at 0 and not at some value like `n` or -1: the "no clash" case is printed straight from the starting value.

Now the tempting wrong turns.

The first is to fix only the first repeat. Someone thinks: "find the first song that appears again later, remove everything up to it". On Example 1 that is the 1 at place 2, and the answer 2 is right. On `1 2 1 2` it removes only the first 1 and prints 1, but `2 1 2` still has 2 twice. **But this gives the wrong answer!** The first repeated song is not the only clash; another pair can sit further right. The lesson: the boundary is decided by the clash **closest to the end**, which is exactly what reading from the end finds first.

The second wrong turn is `n - distinct`, that is, `n` minus the number of different songs. It is the answer to a different question: "remove the fewest songs from **anywhere**". On Example 3 it gives 2, but only front songs may be removed, and the 2 equal songs at the end force 4 out. The lesson: the operation decides the shape of what remains. Here the shape is a suffix, and counting songs ignores the shape.

The third wrong turn is about the `t` playlists. In Java it is natural to make the set a `static` field so that "it is created only once". But then the second playlist starts with all the songs of the first in its set, and it "finds" repeats that are not in the playlist at all. Either create the set inside the loop over playlists, or call `clear()` at the start of each one.

**C++: read from the end with a `set<long long>`.**

```cpp
set<long long> kept;
int cut = 0;
for (int i = n - 1; i >= 0; i--) {
    if (kept.count(a[i])) {
        cut = i + 1;
        break;
    }
    kept.insert(a[i]);
}
cout << cut << "\n";
```

`set` is a balanced tree, O(log n) per step whatever the numbers are. An `unordered_set` with the default hash would usually be faster, but with numbers an adversary chooses it can be slowed down badly; that is the anti-hash trap from the hashing pitfalls chapter. If you want the hash speed, add a random custom hash.

**Java: the same with a `HashSet<Long>`.**

```java
HashSet<Long> kept = new HashSet<>();
int cut = 0;
for (int i = n - 1; i >= 0; i--) {
    if (kept.contains(a[i])) {
        cut = i + 1;
        break;
    }
    kept.add(a[i]);
}
out.append(cut).append('\n');
```

The set is created inside the loop over playlists, so each playlist starts empty. Java's `HashMap` and `HashSet` turn a long chain of colliding keys into a tree, so even bad keys stay at O(log n) per step.

## Writing The Solution

If the backwards walk is clear, the code is a few lines. Sanity checks first:

- Does the loop run from the last index down to 0?
- Is the answer `i + 1` (0-based) at the first song already in the set, and 0 if there is none?
- Is the set fresh for each playlist?
- Does the loop stop at the first repeat, rather than keep going and overwrite the answer with a smaller index?
- Are the song numbers stored in a type that holds 10^9? (`int` is enough, but `long` is harmless.)

[[code-tabs]]

Python, C++, Java and JavaScript walk from the end with a set. The C program uses a small open-addressing hash table with a random multiplier; it marks each slot with the playlist number instead of clearing the table, so 10^4 playlists do not pay for clearing 2^19 slots each time.

## Testing / Reflection

Let's run the code on sample 1 and watch the kept part grow from the end.

[[visual:playlist-dry-run]]

In the first playlist the songs 2, 9, 5, 1 and 4 are new; then the 1 at index 1 is already kept, so 2 songs go. In the second playlist the last 7 is kept and the next 7 stops the walk: 3 songs go.

**Time complexity:** O(n) expected per playlist with a hash set, O(n log n) with a tree set. Over all playlists that is about 2 · 10^5 set steps. The brute force needs about 2 · 10^10 steps in the worst case.

**Space complexity:** O(n) for the set.

Interesting observations:

- **"Remove only from the front" means "keep a suffix".** Name the shape of what remains first.
- **Good suffixes are closed under shortening,** so there is a single boundary, found in 1 pass from the end.
- **The clash closest to the end decides the answer.** Clashes further left do not matter once it is found.
- **A set answers "seen before?" in 1 step.** Song numbers up to 10^9 rule out a plain array.
- **Many playlists means many fresh sets.** State that belongs to 1 case is created inside the case loop.

How we tested it:

- The brute force, trying every `k`, checked every small test.
- Tests like `1 2 1 2` catch the "first repeat only" idea.
- Tests where the last 2 songs are equal catch `n - distinct`.
- Tests with thousands of short playlists that share songs catch a set that is not cleared.
- Long playlists with no repeat, with a repeat at the very front, and with numbers near 10^9 check the speed and the 0 answer.

Common mistakes:

- Fixing only the first repeat.
- Printing `n - distinct`, the answer to "remove from anywhere".
- Printing `i` instead of `i + 1`, an off-by-one in the boundary.
- Sharing 1 set across all playlists.
- An `unordered_set` with the default hash on adversarial numbers, the anti-hash item of the 10 common mistakes of S4 (the hash set tricks and hashing pitfalls chapters).

Related problems in this ladder: `distinct-kite-counts` (another "make them all different" problem, where counts are cut instead of songs), `letter-block-swaps` (a check built from what an operation keeps), and `same-slope-saplings` (a map that counts how often a value was seen).

Interview follow-ups:

- **What if you may remove from both ends?** Then what remains is any contiguous piece, and the question is the longest piece with no repeat. That needs 2 pointers moving together, the sliding window idea from another chapter.
- **What if you may remove from the front, and the playlist keeps growing at the end (a stream)?** Keep the last position of each song in a map, and keep the start of the good suffix; when a new song was last seen at or after the start, move the start just past it.
- **What if each song may appear at most twice?** Use a map from song to count instead of a set, and stop at the first song whose count would reach 3.
- **What if you must report the removed songs?** They are `a[1..k]`; printing them is easy once `k` is known.

**Revision card:** only the front can go, so a suffix stays; walk from the end with a set; the first song already in the set at index `i` gives `k = i + 1`, else 0; fresh set per case.

**When an operation can only cut one end, the answer lives at the other end: walk from there, and the first conflict tells you where to cut.**
