## Problem

**Given 3 registers of member ids (an id can repeat inside a register), print, in increasing order, the different ids that appear in at least 2 of the 3 registers. Print their count first.**

```
Input:
4
5 3 9 3
3
9 7 5
2
7 1

Output:
3
5 7 9
```

5 and 9 are in registers 1 and 2, and 7 is in registers 2 and 3. The id 3 is written twice, but both times in register 1, so it is in only 1 register. The id 1 is only in register 3.

## Understand The Problem

Let's not jump to code. This problem mixes 2 kinds of "how many", and the whole difficulty is keeping them apart. So let's read it slowly.

- **An id counts by registers, not by entries.** The question is "in how many registers does this id appear?", which is 0, 1, 2 or 3. How many times it is written inside a register does not matter.
- **"At least 2 of the 3" means 2 or 3.** An id in all 3 registers is in the answer too.
- **Each id is printed once.** An id in all 3 registers is still 1 line item, not 3.
- **The output is sorted.** Increasing order, whatever order the registers had.
- **The answer can be empty.** Then we print only `0`.

> **Note:** In an interview, when a problem says "appears in a list", ask whether repeats inside one list count. Here they do not, and that one answer decides between a counting map and a set.

The shape of the solution, before we know it:

```
read 3 registers -> for each id, in how many registers is it? -> keep 2 or 3 -> sort -> print count and ids
```

### Questions about the input

- How many entries per register? **From 1 to 10^5.** No register is empty.
- How big is an id? **From 1 to 10^9.** It fits in an `int`, and no arithmetic is done on ids, so there is no overflow risk.
- Can an id repeat inside a register? **Yes,** any number of times.
- Are the registers sorted? **No.** They are in the order the books were borrowed.
- Can the registers have different sizes? **Yes.**

How the input is laid out matters for reading it. Each register is 2 lines: its size `k`, then `k` ids. So the input is always 6 lines. Reading all the numbers as 1 stream of tokens is the simplest: read `k`, then `k` ids, 3 times. There is no `n` for the whole input; each register brings its own size.

### Questions about the output

- What is printed? **The count `m` on 1 line, then the `m` ids on the next line, in increasing order.**
- What if no id qualifies? **Print only `0`,** with no second line.
- How many ids can there be? Every id in the answer uses at least 2 entries, so `m` is at most `(k1 + k2 + k3) / 2`, about `1.5 · 10^5`. The output line can be long, so build it in 1 string.

The task is clear. Let's find the method.

## Coming Up With The Solution

Let's do a few small cases by hand.

**Example 1:** Sample 1: `5 3 9 3`, `9 7 5`, `7 1` → `5 7 9`.

**Why this example?** It has every kind of id: in registers 1 and 2 (5 and 9), in registers 2 and 3 (7), repeated inside 1 register only (3), and alone in 1 register (1). The repeated 3 is the trap.

**Example 2:** Sample 2: `2 4 6`, `1 3 5`, `8 10` → `0`.

**Why this example?** No id is shared. The answer is empty, and the program must print just `0`, not a blank line after it.

**Example 3:** Sample 3: `1000000000 1 1`, `1 1000000000`, `1000000000 1 1 1` → `1 1000000000`.

**Why this example?** Both ids are in all 3 registers. Each must be printed once. It also has the largest id, and the ids are given in no useful order.

**Example 4:** `30 10 20`, `99`, `20 30 10` → `10 20 30`.

**Why this example?** Registers 1 and 3 share everything, and register 2 shares nothing. A solution that only compares register 2 with the others finds nothing.

Let's start from register 1, entry 0, and do Example 1 the way a person would: make a tally sheet with 1 row per id, and for each register put at most 1 tick in a row.

- Register 1 is `5 3 9 3`. Its different ids are 5, 3, 9. Tick 5, 3 and 9 once each. The second 3 adds nothing: 3 already has its tick from this register.
- Register 2 is `9 7 5`. Tick 9 (now 2 ticks), 7 (1 tick) and 5 (now 2 ticks).
- Register 3 is `7 1`. Tick 7 (now 2 ticks) and 1 (1 tick).

The tally sheet: `1: 1`, `3: 1`, `5: 2`, `7: 2`, `9: 2`. The rows with 2 or more ticks are 5, 7 and 9. Already in order here, but in general we must sort them.

Observations:

- **First remove repeats inside each register.** A set of each register gives exactly "the ids this register has".
- **Then count sets, not entries.** A map from id to "number of registers" is the tally sheet.
- **There are 3 pairs of registers: (1, 2), (2, 3) and (1, 3).** Any method that thinks in pairs must not forget one, and must not print an id in all 3 registers 3 times.
- **Sorting is needed anyway.** The output is in increasing order. That makes a sorting-based method a real competitor to hashing here, which we will weigh below.

**A wrong turn first.** "Put all 3 registers together, count every id, and keep the ids with a count of at least 2." On Example 1 the id 3 is written twice, so it gets a count of 2 and is printed. **But this gives the wrong answer!** 3 is in only 1 register. **Lesson: when the question counts places (registers), remove the repeats inside each place before you count. A count of entries is not a count of places.**

**A second wrong turn.** "Find the ids in both register 1 and register 2, and the ids in both register 2 and register 3; print their union." On Example 4 that finds nothing, because register 2 shares nothing. **But this gives the wrong answer!** 10, 20 and 30 are in registers 1 and 3. **Lesson: 3 registers have 3 pairs, not 2. When you list cases by hand, count them: "choose 2 of 3" is 3.**

**A third wrong turn.** "Find the common ids of each of the 3 pairs, put the 3 lists together and sort." On Example 3, the id 1 is common to all 3 pairs, so it appears 3 times in the joined list, and the count says 6 instead of 2. **But this gives the wrong answer!** **Lesson: a union of lists is not a union of sets. Either use a set for the result, or count each id once.**

### Brute force

The plain way follows the question word by word: for every different id, look for it in each register with a plain search from start to end.

```
ids = every different id in the 3 registers
answer = empty list
for each id x in ids:
    c = 0
    for each register r:
        if x is somewhere in r (scan r from the start): c += 1
    if c >= 2: add x to answer
sort answer and print it
```

It is clearly correct: `c` is exactly the number of registers that contain `x`, and repeats inside a register cannot raise `c` above 1 per register.

Notice that even the first line, "every different id", needs care in a brute force: without a set, you find them by checking each entry against the list of ids found so far, which is again a scan. The brute force has to remove repeats too, it just does it slowly.

How slow is it? With `N` entries in all and `U` different ids, each id scans up to `N` entries, so it is about `U · N` steps. With 3 registers of 5 · 10^4 entries and about 10^5 different ids, that is about `10^5 · 1.5 · 10^5 = 1.5 · 10^10`. Even finding the different ids by scanning a list costs that much. Our C++ version of it takes more than 3 seconds against a 1 second limit. It is fine for registers of a few hundred entries.

Where is the waste? Every "is `x` in register `r`?" scans the whole register again. A hash set of register `r` answers it in O(1) on average. Or, if both are sorted, 1 walk through both answers it for all ids at once.

### Optimal

Do the tally sheet with hashing.

1. For each register, build a set of its ids. This removes the repeats inside it.
2. For each id in each set, add 1 to `cnt[id]` in a hash map. Now `cnt[id]` is the number of registers that contain `id`.
3. Collect the ids with `cnt[id] ≥ 2`, sort them, and print the count and the ids.

Let's walk Example 3, `1000000000 1 1`, `1 1000000000`, `1000000000 1 1 1`:

| register | its set | cnt after |
|---|---|---|
| 1 | {1000000000, 1} | 1000000000: 1, 1: 1 |
| 2 | {1, 1000000000} | 1000000000: 2, 1: 2 |
| 3 | {1000000000, 1} | 1000000000: 3, 1: 3 |

Both counts are 3, which is at least 2, so both ids are kept, each once. Sorted: `1 1000000000`. The count is 2. The 7 entries of register 3 and register 1 did not inflate anything, because each set held each id once.

And Example 4: register 1 gives `cnt[30] = cnt[10] = cnt[20] = 1`, register 2 gives `cnt[99] = 1`, register 3 raises 30, 10 and 20 to 2. Kept: 10, 20, 30. The pair (1, 3) was never "forgotten", because we never thought in pairs at all: every register simply adds its ticks.

**Why is it correct?** After step 2, `cnt[x]` is the number of sets that contain `x`, and a set of register `r` contains `x` exactly when register `r` has `x` at least once. So `cnt[x] ≥ 2` means exactly "in at least 2 registers". Each id is a single key of the map, so it is printed once, and the final sort puts the output in increasing order.

**A neat variant: a bitmask instead of sets.** Instead of building a set per register, keep `mask[id]` and do `mask[id] |= 1 << r` for every entry of register `r`. Repeats do not matter, because OR-ing the same bit twice changes nothing. At the end, an id qualifies when its mask has 2 or more bits set: masks 3, 5, 6 and 7. This needs 1 map and no sets, and it also tells you which registers had the id, which is handy for a follow-up like "print the ids in registers 1 and 3 but not 2" (mask 5).

Let's run the bitmask on Example 1. Register 1 (bit value 1) sets `mask[5] = 1`, `mask[3] = 1` (twice, no change), `mask[9] = 1`. Register 2 (bit value 2) makes `mask[9] = 3`, `mask[7] = 2`, `mask[5] = 3`. Register 3 (bit value 4) makes `mask[7] = 6` and `mask[1] = 4`. The masks with 2 bits set are 3 (for 5 and 9) and 6 (for 7). The masks 1 (for 3) and 4 (for 1) have 1 bit. The answer is again 5 7 9, and the masks even say that 7 is in registers 2 and 3.

**A picture that helps.** Draw 3 overlapping circles, 1 per register, like a Venn diagram. Every different id sits in exactly 1 of the 7 regions. The answer is the union of the 4 regions covered by at least 2 circles: "1 and 2 only", "2 and 3 only", "1 and 3 only", and the middle, "all 3". The count map simply tells us, for each id, how many circles cover its region. The picture also explains the third wrong turn: the 3 pairwise common lists are "1 and 2", "2 and 3" and "1 and 3", and each of them includes the middle region. So the middle is counted 3 times. In numbers, `m = |1∩2| + |2∩3| + |1∩3| - 2 · |1∩2∩3|`, and forgetting the `- 2 · |1∩2∩3|` is exactly the bug.

> **Note:** A hash map gives its keys in no useful order. In C++ `unordered_map`, in Java `HashMap`, and even in Python sets, the order you see may look sorted on a small test and fail on a large one. When the output must be sorted, sort it.

**C++.**

```cpp
unordered_map<int, int> cnt;
for (int r = 0; r < 3; r++) {
    unordered_set<int> once(regs[r].begin(), regs[r].end());
    for (int x : once) cnt[x]++;
}
vector<int> ans;
for (auto &kv : cnt)
    if (kv.second >= 2) ans.push_back(kv.first);
sort(ans.begin(), ans.end());
```

Building `once` from the 2 iterators of the vector inserts every entry, and repeats are dropped by the set. `cnt[x]++` creates the key with value 0 the first time, so no separate check is needed.

**Java.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
for (int r = 0; r < 3; r++) {
    HashSet<Integer> once = new HashSet<>();
    for (int v : regs[r]) once.add(v);
    for (int x : once) cnt.merge(x, 1, Integer::sum);
}
int[] ans = cnt.entrySet().stream().filter(e -> e.getValue() >= 2).mapToInt(Map.Entry::getKey).toArray();
Arrays.sort(ans);
```

`merge(x, 1, Integer::sum)` means "put 1 if `x` is new, else add 1". Sorting an `int[]` with `Arrays.sort` is fast; the boxed `Integer` keys are turned back into plain `int` values before the sort.

**When is sorting the better tool?** Here is the other way to solve it, with no hashing at all.

1. Sort each register and drop its repeats (equal neighbours).
2. Put the 3 cleaned registers together and sort again. Now equal ids from different registers sit next to each other.
3. Walk the sorted list. A run of 2 or 3 equal ids is an id in 2 or 3 registers: keep it.

On Example 1: the cleaned registers are `3 5 9`, `5 7 9`, `1 7`. Together and sorted: `1 3 5 5 7 7 9 9`. The runs of length 2 are 5, 7 and 9. The output comes out sorted for free.

There is an even leaner version once each register is sorted and cleaned: no second sort, just 3 pointers, 1 per register. At each step look at the smallest id under the 3 pointers, count how many pointers show it, keep it if the count is 2 or 3, and move those pointers forward. On Example 1 the cleaned registers are `3 5 9`, `5 7 9` and `1 7`:

- The pointers show 3, 5, 1. The smallest is 1, shown by 1 pointer: skip it, move pointer 3.
- They show 3, 5, 7. The smallest is 3, 1 pointer: skip, move pointer 1.
- They show 5, 5, 7. The smallest is 5, 2 pointers: keep 5, move pointers 1 and 2.
- They show 9, 7, 7. The smallest is 7, 2 pointers: keep 7, move pointers 2 and 3.
- They show 9, 9, and register 3 is finished. The smallest is 9, 2 pointers: keep 9.

The kept ids come out as 5, 7, 9, already sorted. This 3-way merge is the same idea as merging in merge sort, and it is the method to use when the registers are given sorted, or are too big to hash.

The trade-off:

- **Time.** Hashing is O(N) on average plus O(m log m) for sorting the answer. Sorting is O(N log N). At `N = 1.5 · 10^5` both are far below the limit.
- **Order.** The output must be sorted, so hashing still ends with a sort. The sorting method produces the order as part of its work.
- **Memory and constants.** Sorting works in plain arrays with no hash tables; in Java that also means no boxing. Hash tables use more memory per id.
- **Worst cases.** A hash table can be slowed down by a bad set of keys; sorting has no bad inputs.
- **Streams.** If the registers arrived one entry at a time and you had to answer "is this id in 2 registers yet?" on the fly, hashing wins: sorting needs all the data first.

So, for this exact problem, both are good, and the sorting method is the natural one in C, where there is no built-in hash set. Our C solution uses it. The lesson of the chapter is to know both and pick by what the output and the input need.

**Complexity boxes.** The brute force is O(U · N). O(N log N) is sorting, which works. O(N) needs O(1) work per entry, which hashing gives on average, plus the sort of the answer. We cannot go below O(N), because every entry has to be read.

## Writing The Solution

Sanity checks before the code:

- Are repeats inside a register removed (or made harmless) before counting?
- Does every register add its ticks, so no pair of registers is forgotten?
- Is each kept id printed once, even when it is in all 3 registers?
- Is the answer sorted before printing?
- When `m = 0`, is only `0` printed?
- Is the long output line built in 1 string, and is the input read fast?

**Test it against the brute force.** Make 3 random registers of 1 to 8 ids each, with ids from 1 to 6 so that repeats and sharing are common, and compare the fast answer with the brute force. Tiny ids make "repeated in 1 register only", "in all 3" and "only in registers 1 and 3" show up in almost every run, so all 3 wrong turns fail quickly.

[[code-tabs]]

The C++, Java, Python and JavaScript versions use a set per register and a count map, then sort the answer. The C version uses the sorting method: sort each register, keep 1 copy of each id, sort the 3 cleaned registers together, and keep the runs of 2 or 3. JavaScript must sort with a compare function, `(p, q) => p - q`, because its default sort compares numbers as text, which would put 10 before 9.

## Testing / Reflection

Let's run the code on Sample 1. Each frame is 1 tick: an id from the set of 1 register, and its count after the tick.

[[visual:in-two-of-three-registers-dry-run]]

The count map ends as 1 for the ids 1 and 3, and 2 for 5, 7 and 9. The repeated 3 of register 1 was ticked once. The kept ids, sorted, are 5 7 9.

**Time complexity:** O(N) on average to build the 3 sets and the count map, plus O(m log m) to sort the `m` kept ids. For `N = 1.5 · 10^5` that is a few hundred thousand hash operations, against about `1.5 · 10^10` steps for the brute force. The sorting method is O(N log N).

**Space complexity:** O(N) for the sets and the map.

Interesting observations:

- **Count places, not entries.** A set per place (or a bit per place) turns "entries" into "places".
- **Thinking in ticks beats thinking in pairs.** Adding 1 per register handles all 3 pairs, and even "all 3", with no special cases.
- **A bitmask records which places, not just how many.** `mask |= 1 << r` handles repeats for free.
- **Hashing loses order.** When the output must be sorted, the sort is part of the solution.
- **Sorting is a full solution on its own.** Sort, clean, merge, and count runs: no hashing, sorted output.

How we tested it:

- The brute force with linear searches checked every small test.
- An id written many times in 1 register only catches counting entries.
- Registers where only registers 1 and 3 share ids catch the forgotten pair.
- Ids in all 3 registers catch printing an id 3 times.
- Registers written in falling order check that the output is sorted.
- 3 registers that are the same 5 · 10^4 ids give the longest output, and 3 registers with nothing in common give the empty answer.
- Large registers with about 10^5 different ids catch the linear search.

Common mistakes:

- Counting entries instead of registers.
- Comparing only 2 of the 3 pairs of registers.
- Printing an id once per pair it belongs to.
- Printing in hash order instead of sorted order.
- Printing an empty second line, or nothing at all, when `m = 0`.
- Making 1 set of all 3 registers first: it removes the repeats, but it also forgets which register each id came from, so nothing can be counted any more.
- Sorting numbers as text in JavaScript, which puts 10 before 9.

Related problems in this chapter: `distinct-value-pairs-target` (counting different pairs, where sorting is also a real alternative), `longest-consecutive-roll-numbers` (a set of the values, then a walk) and `next-number-present-count` (a set answers "is it there?" for every element).

Interview follow-ups:

- **What if there are `R` registers and the question is "in at least `t` of them"?** The same count map works: 1 set per register, keep `cnt ≥ t`. With the bitmask, count the bits with a popcount (up to 64 registers in a `long long` mask).
- **What if the registers are already sorted?** Skip the sets: walk 3 pointers at once, always at the smallest current id, and count how many registers have it. O(N) with O(1) extra memory.
- **What if the ids are small, say at most 10^6?** Use a plain array of counts (or masks) indexed by id instead of a hash map, and read the answer in order by walking the array: no hashing and no sort.
- **What if we need the ids in exactly 1 register?** Keep `cnt == 1`, or masks 1, 2 and 4, which also says which register.
- **What if the registers are too big for memory?** Sort each one on disk, then merge the 3 sorted files with 3 pointers, like the sorted follow-up.

**Revision card:** a set per register (or `mask |= 1 << r`); `cnt[id]` = number of registers; keep 2 or 3; sort; print `m`, then the ids. O(N + m log m), or sort-clean-merge in O(N log N). Traps: counting entries, forgetting the pair (1, 3), printing 3 times, unsorted output.

**When a question counts places, first make each place count once, then add the places up; and when the answer must be sorted, ask whether sorting alone would have done the whole job.**
