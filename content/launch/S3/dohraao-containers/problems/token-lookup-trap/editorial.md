## Problem

**A box of tokens starts empty. Run `q` commands: `give t x` puts `x` tokens of kind `t` in the box, `take t x` takes `x` tokens of kind `t` (or all of them if fewer are left) and prints how many were taken, `ask t` prints how many tokens of kind `t` are in the box, and `kinds` prints how many different kinds have at least 1 token in the box.**

```
Input:
9
give kite 3
give top 2
ask kite
take kite 5
ask ball
kinds
give ball 4
take top 1
kinds

Output:
3
3
0
1
1
2
```

The box gets 3 kite tokens and 2 top tokens, so `ask kite` prints 3. `take kite 5` finds only 3 and takes all 3. Nobody has given a ball yet, so `ask ball` prints 0. Now only top tokens are left: `kinds` prints 1. Then 4 ball tokens come in, 1 top token goes out, and `kinds` prints 2, for top and ball.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's first list what the box must do, and then choose.

> **Note:** A command that only **reads** must never **change** the data. Here `ask t` is a read. Keep that sentence in mind: the most famous trap of this module breaks exactly this rule, and this problem is built to catch it.

Break the statement into parts:

- **`give t x`** adds `x` to the count of kind `t`. A new kind starts at 0. It prints nothing.
- **`take t x`** takes `min(x, count)` tokens of kind `t` and prints that number. If the kind has 0 tokens, it prints 0.
- **`ask t`** prints the count of kind `t`, which is 0 for a kind never given, or one whose tokens are all gone.
- **`kinds`** prints how many kinds have a count of at least 1. A kind whose tokens are all taken does **not** count.

The shape of the solution:

```
count = empty "name -> number" table
give t x -> count[t] += x
take t x -> got = min(x, count of t); lower it by got; print got
ask t    -> print the count of t, or 0
kinds    -> print how many names have a count >= 1
```

### Questions about the input

- How many commands? **1 to 10^5.**
- What is a name? **1 to 8 lowercase English letters.** So names are strings, not small numbers we could use as array indexes.
- How big is `x`? **1 to 1000.** Even if every command gives 1000 tokens of 1 kind, the count is at most 10^5 · 1000 = 10^8, which fits in a 32-bit `int`.
- Can `take` or `ask` name a kind that was never given? **Yes,** and the tests do it often.

### Questions about the output

- One line for every `take`, `ask` and `kinds`, in order. `give` prints nothing.
- At least 1 command is not a `give`, so the output is never empty.

## Coming Up With The Solution

Let's run some commands by hand first.

**Example 1:** the sample above → `3`, `3`, `0`, `1`, `1`, `2`.

**Why this example?** It has all 4 commands. It has a `take` that asks for more than the box holds, an `ask` about a kind that does not exist yet, and a `kinds` right after both. A program that changes the table on `ask ball`, or keeps kite with a count of 0, prints 2 for the first `kinds` instead of 1.

**Example 2:** `ask lattoo`, `kinds`, `take lattoo 1` → `0`, `0`, `0`.

**Why this example?** The box is empty the whole time. Every answer is 0, and that is exactly where careless lookups go wrong. One kind of program prints 1 for `kinds`, and another crashes on the first line.

**Example 3:** `give mango 1`, `give mango 1`, `give apple 7`, `take apple 7`, `kinds`, `ask mango` → `7`, `1`, `2`.

**Why this example?** 2 gives of the same kind add up to 2. Then apple reaches exactly 0, so it must stop counting as a kind. Only mango is left.

What did our hands do? For every command, we found 1 name in our notes and read or changed its number. For `kinds`, we counted the names whose number was not 0. And we never wrote a new name down when someone only asked about it.

Observations:

- Every command touches exactly 1 name, except `kinds`, which needs a count over all names.
- `kinds` becomes easy if the table holds **only** names with a count of at least 1. Then `kinds` is just the size of the table.
- To keep that true, we must remove a name when its count reaches 0, and we must never add a name on a read.

### Which tool and why

We need: find a name, change its number, remove it, and know the number of names. Let's compare 3 candidates from this module, with `d` the number of different names in the table.

| Container | find a name | add or change | remove a name | number of names |
|---|---|---|---|---|
| `vector` of (name, count) pairs | O(d) | O(d) | O(d) | O(1) |
| `map` / `TreeMap` | O(log d) | O(log d) | O(log d) | O(1) |
| `unordered_map` / `HashMap` | O(1) on average | O(1) on average | O(1) on average | O(1) |

A list of pairs works, but every command walks it. A sorted map is fast enough: about 17 steps per command for 10^5 names. A hash map is the fastest here, because we never need the names in sorted order. Both maps tell us their size in O(1), and that is our `kinds`.

Why not a set? A set can say whether a kind is in the box, but not how many tokens it has. We need a number for each name, so we need a map, not a set.

So the tool is a **hash map from name to count**, with 1 rule: a name is in the map only while its count is at least 1.

### Brute force

The simplest correct program keeps a plain list of `[name, count]` pairs. To find a name, walk the list from the start. If the name is missing, append it with count 0. For `kinds`, walk the list and count the pairs whose count is at least 1.

```
pairs = []
find(t):   walk pairs; return the pair with name t, or append [t, 0]
give t x:  find(t).count += x
take t x:  p = find(t); got = min(x, p.count); p.count -= got; print got
ask t:     print find(t).count
kinds:     print how many pairs have count >= 1
```

This is clearly correct, because `kinds` checks every count again. Notice that the brute force may keep names with count 0 in its list, and that is fine **only because** its `kinds` checks the counts.

But it is slow. A test gives 4.5 · 10^4 different names and then asks about 4.5 · 10^4 names that are not there. Each of those asks walks the whole list. That is about 2 · 10^9 string compares. Our C++ version of this ran for about 6 seconds, and the limit is 1 second.

### Optimal

Use a hash map `box` from name to count, and keep the rule: **every key in `box` has a count of at least 1**. Then:

```
give t x: box[t] += x                         (a new key starts at 0, so it becomes x >= 1)
take t x: if t is in box: got = min(x, box[t]); lower it; if it is 0 now, erase t
          else got = 0
          print got
ask t:    print box's value for t if t is a key, else 0   (no insert!)
kinds:    print the size of box
```

Why is this correct? At the start the box and the map are both empty, so the rule holds. `give` either raises a count that is already at least 1, or creates a key with count `x`, which is at least 1. `take` lowers a count, and if it reaches 0, erases the key at once. `ask` and `kinds` change nothing. So after every command, the keys are exactly the kinds with at least 1 token. That makes the size of the map the answer to `kinds`, and the value of a key the answer to `ask`.

Now here is the tempting wrong turn, in C++. `box[t]` is so handy for `give` that a student uses it everywhere, also for `ask`:

```cpp
out += to_string(box[t]) + '\n';   // ask
```

It prints the right number, even 0 for a missing name. Let's run it on Example 2. `ask lattoo` prints 0. Then `kinds` prints `box.size()`, which is 1. **But this gives the wrong answer!** The box is empty, and `kinds` must print 0. What happened? In C++, `operator[]` on a missing key **inserts** that key with the value 0 and then returns it. So a read became a write, and our rule broke: the map now has a key with count 0.

The same bug hides in Example 1, and there it is harder to see. After `take kite 5` the map is {top: 2}. `ask ball` prints 0, which looks right, but the map is now {top: 2, ball: 0}. So the first `kinds` prints 2 instead of 1. Then `give ball 4` makes ball a real kind, and the second `kinds` prints 2, which happens to be right again. A program like this passes many tests by luck. It fails only when an `ask` about a missing name comes before a `kinds`, and the name is not given in between. That is why our tests ask about missing names so often.

> **Note:** In C++, `m[key]` is a write, even when you only read the result. For a read, use `m.find(key)` and compare with `m.end()`, or `m.count(key)` to test if a key is there. Use `m[key]` only where you really want a missing key created, like `m[t] += x` in `give`.

Java has the opposite trap. `HashMap.get(t)` never inserts anything. For a missing key it returns `null`. The danger is the next step. A student writes `int c = box.get(t);`. Java must turn the `Integer` object into an `int`, which is called unboxing. Unboxing `null` throws a `NullPointerException`. On Example 2, the program crashes on the very first line, which is a runtime error.

> **Note:** In Java, read a count with `box.getOrDefault(t, 0)`, or store `box.get(t)` in an `Integer` and check it for `null` before you use it. `box.merge(t, x, Integer::sum)` adds `x` to a count and creates a missing key in 1 call.

There is a third mistake, and it is quieter. A program reads correctly, but on `take` it only lowers the count and never erases a key at 0. Then `kinds` prints `box.size()`, which still counts kinds with no tokens. On Example 3, apple stays in the map with count 0, and `kinds` prints 2 instead of 1.

> **Note:** If you would rather not erase keys, keep a separate number `kinds`. Add 1 when a count goes from 0 to at least 1, and subtract 1 when a count goes from at least 1 to 0. The C reference does exactly this. Both ways are correct; mixing half of each is not.

Now the 2 main languages in detail.

**C++: `unordered_map<string, int>`.** `box[t] += x` for `give`. For `take`, `auto it = box.find(t)`. If `it != box.end()`, take `min(it->second, x)`, lower `it->second`, and call `box.erase(it)` when it reaches 0. For `ask`, print `it->second` or 0. For `kinds`, print `box.size()`. A `std::map<string, int>` works too, with the same calls, at O(log d) each.

**Java: `HashMap<String, Integer>`.** `box.merge(t, x, Integer::sum)` for `give`. For `take`, `Integer have = box.get(t)`; if it is not `null`, compute `got`, then `box.remove(t)` or `box.put(t, have - got)`. `box.getOrDefault(t, 0)` for `ask`, and `box.size()` for `kinds`. Read the input with a `BufferedReader` and a `StringTokenizer`, not `Scanner`, which is slow for 10^5 lines.

**Python: `dict`.** `box.get(t, 0)` never inserts. `box.pop(t, None)` erases without an error if the key is missing. `len(box)` is `kinds`. Note that `collections.defaultdict` has the same trap as C++: reading `box[t]` on a missing key inserts it.

**JavaScript: `Map`.** `box.get(t) ?? 0` reads safely, `box.delete(t)` erases, and `box.size` is `kinds`.

**C.** C has no map. A name has at most 8 letters, so it fits in 1 number: each letter is a digit from 1 to 26 in base 27. The C reference keeps a hash table of these numbers with open addressing, and a separate `kinds` counter as in the last note.

## Writing The Solution

Sanity checks first:

- Does `give` create a missing name, and does `take` erase a name when its count reaches 0?
- Do `take` and `ask` read without inserting anything (C++), and without unboxing `null` (Java)?
- Does `take` print `min(x, count)`, and 0 for a missing name?
- Is `kinds` the size of the map, and does the map hold only counts of at least 1?
- Is all output collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java programs have the same loop: read the command, then do 1 of 4 small things. In C++ the 3 reads use `find`, and only `give` uses `box[t]`. In Java the 3 reads use `get` with a `null` check or `getOrDefault`, and `give` uses `merge`. C++ collects the output in 1 `string`, and Java in 1 `StringBuilder`. The Python version reads all tokens at once and keeps the answers in the list `out`.

## Testing / Reflection

Let's run the code on Example 1 and watch the map after every command.

[[visual:token-lookup-trap-dry-run]]

`give kite 3` and `give top 2` make the map {kite: 3, top: 2}. `ask kite` reads 3. `take kite 5` takes all 3 kite tokens, and the count reaches 0, so kite is erased: {top: 2}. `ask ball` finds no key and prints 0 without adding one. So `kinds` prints 1. `give ball 4` adds a key, `take top 1` lowers top to 1, and `kinds` prints 2. The output is 3, 3, 0, 1, 1, 2.

**Time complexity:** O(q · L) on average, where L ≤ 8 is the length of a name: each command is 1 hash map operation, and hashing a name costs O(L). With a `map` instead, it is O(q · L · log q). The brute force was O(q · d · L).

**Space complexity:** O(q · L) in the worst case, when every `give` brings a new name.

Interesting observations:

- **A rule about the data makes the hard query free.** Because the map holds only kinds with tokens, `kinds` is just its size.
- **Every read must keep the rule.** In C++ the dangerous read is `m[key]`, in Java it is unboxing the `null` from `get`, and in Python it is `defaultdict`.
- **A hash map is the right default when you never need sorted order.** Use `map` or `TreeMap` only when a question asks for "smallest", "next", or a range.

How we tested it:

- The brute force, which re-counts every kind for `kinds`, checked every small test.
- Tests with many `ask` and `take` commands for names never given catch `box[t]` on a read, and the Java unboxing crash.
- Tests where `take` often asks for more than is left keep counts falling to 0, and they catch a map that never erases.
- 2 tests give 4.5 · 10^4 different names and then ask for missing ones, which catches the list of pairs.
- A test with only 1 name, and a test with 3000 names, check the plain cases.

Common mistakes:

- Using `box[t]` in `ask` or `take` in C++, so a read inserts a key with count 0.
- Writing `int c = box.get(t)` in Java, so a missing name crashes the program.
- Forgetting to erase a name when its count reaches 0.
- Letting `take` lower a count below 0 instead of taking `min(x, count)`.
- Searching a list of pairs for every command.

Related problems in this chapter: `boxed-id-match` (another Java boxing trap: comparing 2 `Integer` objects with `==`) and `top-k-frequent` (a count map is step 1 there too).

Interview follow-ups:

- **What if we also need the kind with the most tokens?** Keep a second structure: a sorted set of (count, name) pairs, updated on every change, or a heap with lazy deletion. Then the answer is its largest element.
- **What if names can be long, say 10^5 letters?** Hashing a name then costs O(L), so the total is O(total length of all names). That is still fine; just read the input fast.
- **Is a hash map always O(1)?** Only on average. If many names land in the same bucket, each lookup walks that bucket. On some contest sites, people craft tests against the default hash of `unordered_map` with integer keys. A `map` is always O(log d), so it is the safe choice when you are not sure. For this problem both pass easily.

**Revision card:** names to counts are a hash map: `unordered_map<string, int>` or `HashMap<String, Integer>`. Keep only counts of at least 1, so `kinds` is `size()`. Write with `box[t] += x` or `merge`; read with `find` or `getOrDefault`. `box[t]` on a read is WA (it inserts a 0), `int c = box.get(t)` is RE (it unboxes `null`), keeping zeros is WA, and a list of pairs is TLE.

**A read must never write: in C++ read with `find`, in Java check for `null`, and the size of the map stays true.**
