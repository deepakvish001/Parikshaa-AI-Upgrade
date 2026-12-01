## Problem

**Each of `n` commuters lists the bus stops they use, in any order and maybe with repeats. Commuters who use exactly the same set of stops form 1 group. Print the number of groups and the size of the largest group.**

```
Input:
5
3 4 2 7
2 7 4
5 4 2 4 7 2
1 9
3 7 2 4

Output:
3 3
```

The 5 forms name the sets `{2, 4, 7}`, `{4, 7}`, `{2, 4, 7}`, `{9}` and `{2, 4, 7}`. That is 3 different sets, so 3 groups. The set `{2, 4, 7}` belongs to 3 commuters, the most, so we print `3 3`.

## Understand The Problem

Let's not jump to code. The whole problem is hidden in 1 word: **set**. Let's be exact about it.

A form is a line like `4 2 4 7 2`. As a list it has 5 numbers, in a fixed order. As a set it has only 3 members: 2, 4 and 7. The bus pass office cares about the set:

- **Order does not matter.** `4 2 7` and `7 4 2` are the same commuter route.
- **Repeats do not matter.** `4 2 4 7 2` is still the stops 2, 4 and 7. Writing a stop twice does not make the route longer.
- **Every member matters.** `4 7` is not the same as `2 4 7`. A route that is "almost the same" is a different route.

Here is Sample 1 written both ways:

| commuter | form as written | the set |
|---|---|---|
| 1 | `4 2 7` | `{2, 4, 7}` |
| 2 | `7 4` | `{4, 7}` |
| 3 | `4 2 4 7 2` | `{2, 4, 7}` |
| 4 | `9` | `{9}` |
| 5 | `7 2 4` | `{2, 4, 7}` |

So the real task is: **2 commuters are in 1 group exactly when their sets are equal.** Count the different sets, and find the set shared by the most commuters.

> **Note:** "Same set" is an equivalence: every commuter is in the group of their own set, and 2 commuters in 1 group with a third are in 1 group with each other. That is why "the groups" are well defined. Whenever a problem says "these things count as the same", ask yourself what 1 standard form all of them could be turned into.

The shape of the solution, before we know it:

```
read n forms -> turn each form into 1 standard key -> count the keys in a map -> print (number of keys, largest count)
```

### Questions about the input

- How many commuters? **From 1 to 10^5.**
- How long is a form? **At least 1 stop.** All forms together have at most 10^5 stop codes, so one form can be very long while the others are short.
- How big is a stop code? **From 1 to 10^6.** Codes have different numbers of digits: 7, 23 and 123 can all appear.
- Can a form repeat a stop? **Yes,** any number of times.
- Can 2 commuters write exactly the same line? **Yes.** They are 2 commuters in 1 group.

### Questions about the output

- How many numbers? **2, on 1 line:** the number of groups, then the largest group size.
- Can there be 0 groups? **No.** There is at least 1 commuter, and every commuter is in a group.
- What if 2 groups tie for the largest? **We print the size only,** so a tie changes nothing.
- How big can the numbers get? **At most 10^5.** An `int` is fine here.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out some cases by hand.

**Example 1:** Sample 1 above → `3 3`.

**Why this example?** It has every kind of difference in a small space: a reordered form (commuter 5), a form with repeats (commuter 3), a subset of another set (commuter 2) and a form that matches nobody (commuter 4).

**Example 2:** forms `10 20`, `20 10`, `20 10 20` → `1 3`.

**Why this example?** All 3 forms look different as text, and all 3 are the same set. A solution that compares the lines as they were written finds 3 groups here.

**Example 3:** forms `1 23`, `12 3`, `123`, `3 12` → `3 2`.

**Why this example?** The digits 1, 2 and 3 appear in every form. The sets `{1, 23}`, `{3, 12}` and `{123}` are all different, but if you write their members next to each other with no space, `{1, 23}` and `{123}` both look like `123`. This example is aimed at the key, not at the grouping.

**Example 4:** forms `5 5 5`, `5`, `5 5` → `1 3`.

**Why this example?** Only repeats. The lists have lengths 3, 1 and 2, yet all 3 are the set `{5}`.

Let's start from commuter 1 and group Example 1 by hand. For each form we write its set, then look at the groups we already have:

- Commuter 1, `4 2 7`: the set `{2, 4, 7}`. No groups yet, so it starts group A. Sizes: A = 1.
- Commuter 2, `7 4`: the set `{4, 7}`. It is not equal to A, because 2 is missing. It starts group B. A = 1, B = 1.
- Commuter 3, `4 2 4 7 2`: the set `{2, 4, 7}`. Equal to A. A = 2.
- Commuter 4, `9`: the set `{9}`. A new group C. C = 1.
- Commuter 5, `7 2 4`: the set `{2, 4, 7}`. Equal to A. A = 3.

3 groups, the largest has 3 commuters: `3 3`.

Observations:

- **Comparing sets by hand, we sorted them without noticing.** We wrote `{2, 4, 7}` in increasing order every time, so "equal to A" was a quick look. That is the trick: **write every set in 1 fixed order, and equal sets become equal lists.**
- **Sorting alone is not enough, repeats must go too.** `4 2 4 7 2` sorted is `2 2 4 4 7`, which is not the list `2 4 7`.
- **Once each form has a standard key, grouping is counting.** The number of groups is the number of different keys. The size of a group is how often its key appears.
- **Counting equal keys is a frequency map,** exactly as in the lesson: 1 pass, `count[key] += 1`.

**A wrong turn first.** It is tempting to say: "sort each form, and compare the sorted lists". On Example 4 that gives `5 5 5`, `5` and `5 5`, 3 different lists, so 3 groups. **But this gives the wrong answer!** The answer is 1 group. Sorting fixes the order but keeps the repeats, and the repeats are not part of the set. **Lesson: before you build a key, list every way 2 "equal" things can differ (here: order and repeats) and make sure the key removes all of them.**

**A second wrong turn.** Now the key is "sorted, repeats dropped", and to put it in a map someone turns it into a string by writing the numbers one after another: `{2, 4, 7}` becomes `"247"`. On Example 3, `{1, 23}` becomes `"123"` and `{123}` also becomes `"123"`. **But this gives the wrong answer!** 2 different sets got 1 key, so the program finds 2 groups instead of 3. **Lesson: a key must be different for different things, not only equal for equal things. Put a separator between the parts: `"1 23 "` and `"123 "` can never be confused.**

### Brute force

The plainest idea follows the hand run: keep a list of groups, and compare each new commuter with the commuters already placed.

```
for each commuter t:
    S = the set of t's stops
    for each earlier commuter u:
        if set(u) == S: put t in u's group, stop
    if no match: t starts a new group
count the groups and their sizes
```

It is correct: 2 sets are compared as sets, so order and repeats can never fool it. But with `n = 10^5` commuters who all have different sets, commuter `t` is compared with all `t - 1` earlier ones: about `n² / 2 = 5 · 10^9` set comparisons. Even at 1 nanosecond each, that is 5 seconds; real set comparisons are much slower. It is a fine checker for small tests and nothing more.

Where is the waste? Every comparison asks "is this set equal to that set?" again and again. If each set had a standard name, we could ask a hash map "have I seen this name?" in O(1) instead of comparing with everyone.

### Optimal

Give every set 1 standard name, its **signature**, and count the signatures.

**Step 1: the signature of a form.** Sort the stops, drop the repeats, and join them into a string with a space after each stop. `4 2 4 7 2` → sorted `2 2 4 4 7` → without repeats `2 4 7` → the string `"2 4 7 "`.

**Step 2: count.** Keep a hash map from signature to the number of commuters with it. For each commuter, add 1 to the count of their signature, and remember the largest count seen.

**Step 3: answer.** The number of groups is the number of keys in the map. The largest group is the largest count.

Let's walk Sample 1 with the map:

| commuter | form | signature | map after | largest |
|---|---|---|---|---|
| 1 | `4 2 7` | `"2 4 7 "` | `{"2 4 7 ": 1}` | 1 |
| 2 | `7 4` | `"4 7 "` | `{"2 4 7 ": 1, "4 7 ": 1}` | 1 |
| 3 | `4 2 4 7 2` | `"2 4 7 "` | `{"2 4 7 ": 2, "4 7 ": 1}` | 2 |
| 4 | `9` | `"9 "` | 3 keys, `"9 "` has 1 | 2 |
| 5 | `7 2 4` | `"2 4 7 "` | `"2 4 7 "` has 3 | 3 |

3 keys and a largest count of 3: `3 3`, the same as the hand run.

**Why is it correct?** We need 2 facts. First, equal sets give equal signatures: the signature depends only on which stops are in the set, because sorting removes the order and dropping repeats removes the repeats. Second, different sets give different signatures: from the string `"2 4 7 "` we can read the set back by splitting at the spaces, so 2 different sets can never produce the same string. Together: 2 commuters share a signature exactly when they share a set. So the keys of the map are the groups, and the counts are the group sizes.

**C++.**

```cpp
string signature(vector<int>& stops) {
    sort(stops.begin(), stops.end());
    stops.erase(unique(stops.begin(), stops.end()), stops.end());
    string key;
    for (int s : stops) {
        key += to_string(s);
        key += ' ';
    }
    return key;
}
// for each commuter:
string key = signature(stops);
int c = ++groups[key];
best = max(best, c);
```

`unique` moves the repeats of a **sorted** range to the end and returns where the distinct part stops; `erase` then cuts the tail. It only removes repeats that sit next to each other, which is why it must come after `sort`. `groups` is an `unordered_map<string, int>`, and `++groups[key]` creates the key with 0 and adds 1 in 1 step.

**Java.**

```java
static String signature(int[] stops) {
    Arrays.sort(stops);
    StringBuilder key = new StringBuilder();
    for (int i = 0; i < stops.length; i++) {
        if (i > 0 && stops[i] == stops[i - 1]) continue;
        key.append(stops[i]).append(' ');
    }
    return key.toString();
}
// for each commuter:
String key = signature(stops);
int c = groups.merge(key, 1, Integer::sum);
best = Math.max(best, c);
```

After `Arrays.sort`, a repeat always sits right after its first copy, so "skip it if it equals the one before" drops all the repeats. `groups.merge(key, 1, Integer::sum)` puts 1 for a new key and adds 1 to an old one, and it returns the new count, which is exactly what we compare with `best`.

**Other keys that work.** In Python a tuple is hashable, so `tuple(sorted(set(stops)))` is a fine key with no separator problem at all. In C++ a `map<vector<int>, int>` also works, because vectors compare element by element; it costs a `log` factor for the tree. A `frozenset` in Python works too. Our reference uses strings in all 3 languages so the code reads the same everywhere.

**Why not a count array?** The lesson says a plain array beats a map when the keys are small numbers. Here a key is a whole set of stops, and there are far too many possible sets to give each one a slot. So a hash map is the right tool.

## Writing The Solution

Sanity checks before the code:

- Does the signature sort the stops **as numbers**? Sorting `"10"` and `"2"` as text puts `10` first. That is still consistent, so it would not break grouping, but numeric sorting is the clear choice.
- Are the repeats dropped **after** sorting?
- Is there a separator after every stop, so `{1, 23}` and `{123}` differ?
- Is `best` updated with the count **after** adding 1?
- Is the number of groups taken from the map's size, not counted by hand?
- Do we read `k` and then exactly `k` codes, so the next commuter starts at the right place?

**About the input size.** All forms together hold at most 10^5 codes, so the input is under 1 MB. Still, use `ios::sync_with_stdio(false)` in C++ and the small `In` reader in Java; reading 10^5 numbers with `Scanner` is slow for no reason. In C++, `groups.reserve(2 * n)` makes room in the map once, so it does not rebuild itself as it grows.

[[code-tabs]]

The C++ and Java code match line by line: read `n`, then for each commuter read `k` and the codes, build the signature, and count it. The Python version uses `sorted(set(stops))`, which drops repeats first and sorts second; for a set the order of these 2 steps does not matter. JavaScript uses a `Set` and sorts with `(a, b) => a - b`, because its default `sort` compares as text. C has no hash map, so the C version groups by sorting instead: it sorts every commuter's stops, then sorts the commuters by their stop lists, and equal sets end up next to each other, where 1 pass counts them.

## Testing / Reflection

Let's run the code on Sample 1. We watch each form turn into its key, and the map grow.

[[visual:route-groups-dry-run]]

The keys are `2 4 7`, `4 7`, `2 4 7`, `9`, `2 4 7`. The map ends with 3 keys, and the key `2 4 7` has the largest count, 3.

**Time complexity:** let `K` be the total number of codes in the input. Sorting a form of length `k` costs `O(k log k)`, so all forms cost `O(K log K)` at most. Building the strings and hashing them costs `O(K)` characters in all. Every map step is O(1) on average. Total: `O(K log K)`, about `10^5 · 17` steps at the limits, against about `5 · 10^9` set comparisons for the brute force.

**Space complexity:** `O(K)` for the keys stored in the map.

Interesting observations:

- **Grouping is counting with a good key.** Once equal things share a key, the number of groups is the map's size.
- **A key has 2 jobs.** Equal things must get equal keys (sort, drop repeats) and different things must get different keys (the separator). Most bugs break 1 of the 2.
- **Sorting a short signature is cheap.** We pay `O(k log k)` per form, and the total stays near-linear.
- **The order of commuters does not matter.** Shuffle the forms and the answer stays the same, which makes a nice quick test.

How we tested it:

- The brute force, comparing real sets pairwise, checked every small test.
- Forms that differ only in order catch a key that keeps the written order.
- Forms that differ only in repeats (`5 5 5`, `5`, `5 5`) catch a key that keeps repeats.
- Sets like `{1, 23}`, `{12, 3}` and `{123}`, and `{4, 56}`, `{45, 6}` and `{456}`, catch a key with no separator.
- Subsets of a set check that "almost equal" stays apart.
- 10^5 commuters with 1 stop each, and 1 commuter with 10^5 stops, check both ends of the size limits.

Common mistakes:

- Sorting the stops but keeping the repeats.
- Dropping the repeats but not sorting, so the written order leaks into the key.
- Joining the numbers with no separator.
- Using `unique` in C++ without sorting first, which leaves repeats that are not next to each other.
- Printing the number of commuters, or the number of distinct stops, instead of the number of groups.

Related problems in this chapter: `cipher-shift-families` (a signature made of letter differences), `matching-domino-pairs` (a signature of 2 numbers, the smaller first) and `equal-row-column-pairs` (rows turned into keys and looked up).

Interview follow-ups:

- **What if repeats did matter, so `5 5 9` and `5 9` are different?** Then the key is the sorted list with the repeats kept, a multiset. Only the "drop repeats" step goes away.
- **What if order mattered too?** Then the form as written is already the key. No sorting at all.
- **What if the stops were up to 60 and we wanted no sorting?** Use a 64-bit mask: bit `s` is on when stop `s` is in the set. Equal sets give equal numbers, and the mask is a cheap key.
- **What if the sets were huge and we wanted to avoid long string keys?** Hash each sorted set to a 64-bit number (or 2 numbers), and compare the full sets only when hashes match.
- **What if we had to print the commuters of the largest group?** Store the list of commuter numbers per key instead of a count, with `computeIfAbsent(key, k -> new ArrayList<>())` in Java.

**Revision card:** signature = sorted distinct stops with a separator; count signatures in a hash map; answer = map size and largest count; `O(K log K)`; never keep repeats, never keep the written order, never glue numbers together.

**When things count as "the same" under some rule, turn each one into 1 standard key that removes exactly that rule, and let a hash map do the grouping.**
