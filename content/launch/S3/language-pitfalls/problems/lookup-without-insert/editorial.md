## Problem

**Given a dictionary of `n` words with non-zero points and `q` lookups, print each looked-up word's points or `unknown`, and then a check line: the dictionary's size and its `k` best words by points, ties in alphabetical order.**

```
Input:
5 4 4
mango 7
kite 3
ruler -2
zebra -5
apple 7
kite
banana
ruler
cat

Output:
3
unknown
-2
unknown
5 apple mango kite ruler
```

kite has 3 points and ruler has -2. banana and cat are not in the dictionary. The dictionary still has 5 words at the end. apple and mango tie at 7, so apple comes first, then kite and ruler.

## Understand The Problem

Let's not jump to code. Every part of this task looks easy, and that is exactly why it hides traps. Let's read the statement slowly and pull out every fact.

Break the statement into parts:

- **A lookup only reads.** It prints the points, or `unknown`. The statement says it in plain words: looking up a word must never change the dictionary.
- **No word has 0 points.** Points are positive or negative, never 0. Remember this fact; it makes 1 wrong idea look safe.
- **The check line has 2 parts.** First the number of words in the dictionary, then the `k` best words.
- **The ranking has 2 keys.** More points first. Equal points go in alphabetical order of the word.
- **Negative words can be in the top `k`.** `k` can be as large as `n`, so the check line can reach words with negative points.

The shape of the solution, before we know it:

```
read the dictionary -> answer each lookup without changing anything -> sort once -> print the size and the first k
```

> **Note:** This chapter is about language traps. The real algorithm here is "a map plus 1 sort". Every tempting wrong solution in this problem has that algorithm. They fail because of what 1 line of reading or comparing quietly does in C++, Java or Python.

### Questions about the input

- How many words and lookups? **Up to 3 · 10^4 each.** Scanning the whole dictionary for every lookup is up to 9 · 10^8 string compares, too slow. A hash map answers each lookup in about 1 step.
- How big are the points? **From -10^6 to 10^6.** They fit in an `int`. There is no overflow trap here, but there is a boxing trap in Java.
- How long are the words? **1 to 8 lowercase letters.** Comparing 2 words is cheap.
- Can a lookup be almost a dictionary word, like a prefix of it? **Yes.** `pe` is not `pen`. A lookup matches only the whole word, letter for letter, so it is `unknown`.

### Questions about the output

- How many lines? **`q + 1`.** 1 per lookup, then the check line.
- Is the dictionary size always `n`? **In a correct program, yes.** That is the point of the check line: it catches a program that changed the dictionary while it was only meant to read it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the sample above → `3`, `unknown`, `-2`, `unknown`, `5 apple mango kite ruler`.

**Why this example?** It has known and unknown lookups, a tie at the top (apple and mango), and a negative word inside the top 4. If an unknown word sneaks into the dictionary with 0 points, it lands right above ruler.

**Example 2:** 5 flowers at 500 points and genda at -200, `k = 5`, lookups juhi and mogra → `500`, `unknown`, `6 bela chameli gulab juhi kamal`.

**Why this example?** The whole top 5 is 1 big tie, so the order comes only from the alphabet. The points are 500, past 127, which matters in Java.

**Example 3:** dhol -1 and tabla -3, lookups veena, veena, dhol → `unknown`, `unknown`, `-1`, `2 dhol tabla`.

**Why this example?** All words are negative and `k = n`. The same unknown word is asked 2 times. A phantom veena with 0 points would rank first.

What did our hands do? For each lookup we glanced at the dictionary: there or not there. We did not write anything down. At the end we sorted all words once by points and broke ties by the alphabet.

Observations:

- Lookups and the final ranking are separate jobs. The lookups never affect the ranking, as long as they really only read.
- The ranking is a sort by 2 keys: points from high to low, then the word from low to high.
- Sorting once at the end is enough, because the dictionary never changes.

### Brute force

Let's first write something we are sure is correct. Keep the dictionary as a plain list of pairs.

```
for each lookup w:
    walk the whole list; if some pair has the word w, print its points, else print unknown
for i in 1 .. k:
    pick the best pair left (more points, or equal points and a smaller word), print it, remove it
```

This follows the statement word for word. But each lookup walks up to 3 · 10^4 pairs, so `q` lookups cost up to 9 · 10^8 steps, and picking the best `k` times costs up to `n · k`, again 9 · 10^8. Too slow. We keep it as a checker for the small tests.

### Optimal

A hash map from word to points answers a lookup in O(1) on average. Then 1 sort gives the ranking.

```
dict = map from word to points (filled from the n lines)
for each lookup w:
    if w is in dict: print dict's points for w      (a read that never adds)
    else:            print unknown
ranked = all words of dict, sorted by (points high to low, then word)
print size of dict, then the first k words of ranked
```

Why is this correct? Each lookup prints the stored points or `unknown`, exactly as asked, and it never adds or changes a key, so after all lookups `dict` is still the dictionary from the input. The size is then `n`. Sorting by the pair (negative points, word) puts more points first and breaks ties alphabetically. The words are all different, so no 2 words compare equal, and the first `k` words are exactly the `k` best. The cost is O(1) per lookup on average and O(n log n) for the sort, times the word length, at most 8.

Which map? A hash map (`unordered_map`, `HashMap`, a Python `dict`) is the natural choice for lookups. A sorted map (`std::map`, `TreeMap`) works too, with O(log n) per lookup, and it would even give the words in alphabetical order for free. But the ranking needs points first, so we sort anyway. The traps below are the same for both kinds of map.

Now the part this chapter is really about: "a read that never adds". Each language has a way to break it.

**The C++ trap: `dict[w]` inserts.** Here is the tempting wrong turn. A C++ programmer knows that `map[]` gives 0 for a missing key. No word has 0 points, so 0 can mean "unknown":

```
int s = dict[w];
if (s == 0) out += "unknown\n";
else out += to_string(s) + '\n';
```

Every lookup answer is right. **But this gives the wrong answer!** On sample 1 the check line is `7 apple mango kite banana`, not `5 apple mango kite ruler`.

Why? `operator[]` must return a reference to a value inside the map. If the key is missing, there is no value to refer to, so `operator[]` first inserts the key with a value-initialised `int`, which is 0. So the lookup of banana added banana with 0 points, and the lookup of cat added cat. The dictionary grew from 5 to 7 words. And in the ranking, banana with 0 points is above ruler with -2. With `k = 4`, banana took ruler's place. On sample 3, `veena` was added once, even though it was asked 2 times, and it went to the top: `3 veena dhol`.

The fix is to read without `[]`: `auto it = dict.find(w); if (it == dict.end()) ...`, or `dict.count(w)`, or `dict.contains(w)` in C++20. `dict.at(w)` is also a pure read, but it throws `out_of_range` for a missing key, so test first. A good habit: pass a map you only read as `const map<string, int>&`. Then `dict[w]` does not even compile, and the compiler finds the bug for you.

> **Note:** `dict[w]` hides in innocent places: `if (dict[w])`, `cout << dict[w]`, `dict[w] > best`. Each of them inserts a missing key. The only place where `[]` is right is when you mean to write, like `dict[w] = s` or `dict[w]++`.

**The Java trap: unboxing `null`.** A Java programmer writes the same idea:

```
int s = dict.get(w);
if (!dict.containsKey(w)) sb.append("unknown\n");
```

`dict.get(w)` returns an `Integer` object, or `null` for a missing word. Assigning it to an `int` unboxes it by calling `intValue()`. Unboxing `null` throws. On sample 1 the 2nd lookup, banana, stopped the program with:

```
java.lang.NullPointerException: Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.HashMap.get(Object)" is null
```

The `containsKey` test comes 1 line too late. The fix: keep the result as `Integer s = dict.get(w);` and test `s == null` before using it as a number. `getOrDefault(w, 0)` also never inserts and never throws. But be careful with `computeIfAbsent` and `merge`: those do add keys.

**The Java trap: `==` on 2 `Integer` objects.** The ranking needs a comparator. A tempting version:

```
Integer sa = dict.get(a), sb = dict.get(b);
if (sa == sb) return a.compareTo(b);
return sb - sa;
```

For 2 equal points like 500, `sa == sb` compares 2 object references, not 2 numbers. Java keeps 1 shared object only for each value from -128 to 127, the Integer cache. The 2 objects for 500 are different, so `==` is false, and the comparator returns `500 - 500 = 0`: "these 2 words are equal". The alphabetical tie-break never runs, and the stable sort keeps the `HashMap`'s own order. On sample 2 that program printed `6 kamal bela chameli gulab juhi`. Every test where the tied points are inside -128..127 passes, which makes the bug hard to see. The fix: unbox to `int` first, or use `sa.equals(sb)`, and return `Integer.compare(sb, sa)`.

Where do these objects come from? `dict.put(w, Integer.parseInt(t))` turns the `int` into an `Integer` with `Integer.valueOf`. For -128..127 that returns the shared cached object; for every other value it makes a new object. So 2 words with 500 points hold 2 different objects, even though they were read from the same text "500".

> **Note:** `sb - sa` is safe here only because points are within ±10^6. If values can be near ±2 · 10^9, the difference overflows and the comparator lies. `Integer.compare` never overflows, so make it your default.

**The Python trap: `defaultdict`.** A `collections.defaultdict(int)` behaves like C++ `map[]`: reading `score[w]` for a missing word adds it with 0. On sample 3 the Python version with a `defaultdict` printed `3 veena dhol`. A plain `dict` is safe: `score.get(w)` returns `None` and adds nothing, and `w in score` only tests. Plain `score[w]` raises `KeyError` for a missing word, which is loud, not silent.

**JavaScript and C.** In JavaScript, `Map.get` returns `undefined` for a missing key and adds nothing. The C reference has no map at all: it sorts the words once, finds each lookup with `bsearch`, and then sorts again by points for the check line.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- C++: is there no `dict[w]` in the lookup loop, only `find`, `count` or `contains`?
- Java: is the result of `get` an `Integer` that is tested for `null` before use?
- Java: does the comparator compare `int` values, with `Integer.compare`?
- Python: is it a plain `dict` read with `get`?
- Does the sort put more points first and break ties by the word?

[[code-tabs]]

The C++ code fills an `unordered_map` with `dict[w] = s`, the 1 place where `[]` is right, answers lookups with `find`, and sorts pairs `(-points, word)`. The Java code keeps `Integer s`, tests it for `null`, and sorts the words with a comparator on `int` values. The Python version uses `score.get(w)` and `sorted` with the key `(-score[x], x)`.

## Testing / Reflection

Let's run the code on sample 1 and watch the dictionary stay the same size.

[[visual:dictionary-dry-run]]

Lookup 1 is kite: found, 3 points. The dictionary has 5 words. Lookup 2 is banana: missing, so `unknown`, and the dictionary still has 5 words. Lookup 3 is ruler: found, -2 points. Lookup 4 is cat: missing, `unknown`, still 5 words. Then the sort orders all 5 words: apple and mango with 7 (apple first by the alphabet), kite with 3, ruler with -2, zebra with -5. The first 4 go on the check line: `5 apple mango kite ruler`.

### How to catch it on your own machine

Phantom keys never crash anything, so you have to look for them. 2 cheap habits help. First, after the lookups, print the size of the map to the error stream (`cerr << dict.size()` in C++, `System.err.println(dict.size())` in Java) and check that it is still `n`. Second, run a tiny input where every lookup is unknown, like sample 3. A correct program prints the same check line as if there were no lookups at all. If the size went up, some line in your lookup loop writes to the map. In Java, the same tiny input makes the `null` bug throw at once, so you see it before the judge does.

**Time complexity:** O((n + q) · L) on average for building the map and answering the lookups, plus O(n log n · L) for the sort, where L ≤ 8 is the word length.

**Space complexity:** O(n · L) for the map and the sorted list of words.

Interesting observations:

- **A read can be a write.** In C++ `map[]` and in Python `defaultdict`, reading a missing key creates it. The program prints the right answers and silently corrupts its own data.
- **The damage shows up later, somewhere else.** The lookups were right; the check line was wrong. That is why the statement asks for the size: it is the cheapest way to notice phantom keys.
- **Phantoms have a value too.** They do not only inflate the size. With 0 points, they outrank every negative word.
- **Boxed numbers compare by identity.** `==` on 2 `Integer` objects works up to 127 and fails from 128, so small tests never show the bug.

How we tested it:

- The brute force, with a plain list and repeated picking, checked every small test.
- Every sample has an unknown lookup, so the Java `int s = dict.get(w)` version throws at once.
- Many tests have mostly negative words and `k = n`, so a phantom 0-point word changes the printed ranking, not only the size.
- Tests with big ties (500, 128, -500) catch `==` on `Integer`; 1 edge test ties at 100 and 127, inside the cache, where `==` happens to work.
- The same unknown word is often asked many times; it may be added only once, but once is enough to fail.
- 1 large family asks only for dictionary words; there an inserting lookup changes nothing, and every version agrees.

Common mistakes:

- Reading with `dict[w]` in C++ (or a `defaultdict` in Python) and treating 0 as missing.
- Writing `int s = map.get(w)` in Java before checking for `null`.
- Comparing 2 `Integer` objects with `==`, or subtracting them in a comparator when values can be large.
- Forgetting the alphabetical tie-break.
- Printing `n` from the input instead of the map's real size. It hides the bug, but the ranking still shows it.

Related problems in this chapter: `boxed-score-equals` (more about `==` versus `equals` on boxed numbers) and `purge-while-scanning` (a container that changes while you walk over it).

Interview follow-ups:

- **What if `k` is small, like 10, and `n` is large?** You do not need a full sort. In C++, `partial_sort` puts the best `k` in order in O(n log k). In Java, keep a min-heap of size `k` with a `PriorityQueue`. The comparator rules stay the same.
- **What if the game also has `set w p` commands that change points?** Then the ranking changes over time. Keep an ordered set of pairs `(-points, word)`: to change a word, erase its old pair and insert the new one. Each change is O(log n), and the first `k` elements are the top list.
- **What if we want to count how often each unknown word was asked?** Then inserting is exactly what we want, but into a separate map: `misses[w]++`. The rule is not "never use `[]`". It is "use `[]` only when you mean to write".

- **What if a lookup may differ only in letter case, like `Kite` and `kite`?** Decide 1 form and convert both sides to it: lower-case every dictionary word when you store it and every lookup before you search. Never search with a key in a different form, or a correct word looks unknown.

**Revision card:** to read a map, use a read that never adds: C++ `find` / `count` / `contains`, Java `get` into an `Integer` with a `null` test (or `getOrDefault`), Python `dict.get`. C++ `map[]` and Python `defaultdict` insert a missing key with 0, and Java unboxing a `null` throws. In a Java comparator compare `int` values with `Integer.compare`, never `Integer == Integer`. Sort once by (-points, word).

**A lookup should leave no footprints: read with find or get, and keep [] for the times you mean to write.**
