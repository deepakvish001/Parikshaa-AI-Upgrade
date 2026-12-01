## Problem

**Given `n` flavour codes and a window size `k`, print how many different codes each window of `k` consecutive codes holds.**

```
Input:
7 3
5 5 8 3 8 1 1

Output:
2 3 2 3 2
```

There are 5 windows of 3 boxes. The 1st window is 5, 5, 8: the code 5 comes 2 times but is 1 flavour, so it holds 2 different codes. The 2nd window is 5, 8, 3: 3 different codes. Then 8, 3, 8 has 2, then 3, 8, 1 has 3, and the last window 8, 1, 1 has 2.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **A window is `k` codes in a row.** It starts at some box and takes the next `k` boxes, with no gaps. The 1st window starts at box 1, the 2nd at box 2, and the last one ends at box `n`.
- **There are `n − k + 1` windows.** A window can start at box 1, 2, and so on up to box `n − k + 1`. After that there are not enough boxes left. So for `n = 7` and `k = 3` there are 5 windows, and for `k = n` there is exactly 1.
- **"Different codes" means we count each code once.** A window with codes 8, 3, 8 holds 2 different codes, not 3. In other words, the answer for a window is the size of the **set** of its codes.
- **A code can be as big as 10^9.** We cannot use the code as an index into an array of size 10^9; that would need gigabytes of memory. This is exactly the job of a hash map: it stores only the codes that really appear.

The shape of the solution, before we know it:

```
read the codes -> keep some summary of the current window -> move the window 1 step at a time
```

> **Note:** 2 neighbouring windows share almost everything. The window that starts at box 2 has the same codes as the window that starts at box 1, except that it loses box 1 and gains box `k + 1`. When the work for one window repeats most of the work for the last one, look for a way to update instead of starting over.

### Questions about the input

- How many codes? **From 1 to 8 · 10^4.**
- How big is `k`? **From 1 to `n`.** So the window can be a single box, or all of them.
- How big is a code? **From 1 to 10^9.** That fits in a 32-bit `int`, whose largest value is 2147483647. We never add codes or multiply them; we only compare them and use them as keys. So nothing can overflow.

### Questions about the output

- How many numbers? **`n − k + 1`**, all on 1 line, separated by single spaces.
- How big can an answer be? **At most `k`**, when every code in the window is different. At least 1, because a window is never empty.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `n = 7`, `k = 3`, codes `5 5 8 3 8 1 1` → `2 3 2 3 2`.

**Why this example?** Codes repeat inside a window (5, 5 and 8, 8 and 1, 1). And when the window moves, sometimes the code that leaves still has a copy inside the window. When the 1st window 5, 5, 8 becomes 5, 8, 3, the 5 at box 1 leaves, but the 5 at box 2 stays. Any idea that forgets about copies breaks right here.

**Example 2:** `n = 4`, `k = 1`, codes `1000000000 7 7 1000000000` → `1 1 1 1`.

**Why this example?** With `k = 1` every window is 1 box, so every answer is 1, even when 2 windows show the same code. It also has the largest code, 10^9, so a solution that uses codes as array indexes fails at once.

**Example 3:** `n = 5`, `k = 5`, codes `6 2 6 2 6` → `2`.

**Why this example?** Here `k = n`, so there is only 1 window and only 1 number to print. A loop that is off by 1 prints 0 numbers or 2 numbers here.

What did we do by hand in Example 1? For the 1st window we looked at all 3 codes. But for the 2nd window we did not start again. We said: "5 leaves, 3 joins." Then we asked 2 small questions:

- Does the code that leaves still appear in the window? If yes, the number of different codes does not drop.
- Is the code that joins new to the window? If yes, the number goes up by 1.

To answer both questions fast, it is not enough to know **which** codes are in the window. We must know **how many times** each code is in the window. That is a frequency map: code → count.

Observations:

- Moving the window 1 step right is 2 events: the code at the left end leaves, and 1 new code joins at the right end.
- If we keep `count[code]` for the current window, both events are 1 update each.
- The number of different codes is the number of codes whose count is at least 1.
- If we **erase** a code from the map the moment its count drops to 0, then every key in the map has count at least 1. Then the answer is just the size of the map.

Why is that last step right? Think of it as a rule we keep true after every update: "the map holds exactly the codes of the current window, each with its count, and no key with count 0". At the start the map is empty and the window is empty, so the rule holds. Adding a code raises its count, and creates the key if it was missing. Removing a code lowers its count, and if that count reaches 0 we erase the key. After both steps the rule still holds. So at every moment the keys of the map are exactly the different codes in the window, and the number of keys is the answer.

### Brute force

Let's first write something we are sure is correct. For each window, put its `k` codes into a fresh, empty set, and print the size of the set. A set keeps each value once, which is exactly "count each code once".

```
for start = 0 to n - k:
    seen = empty set
    for j = start to start + k - 1:
        add code[j] to seen
    print size of seen
```

This is clearly correct. But how much work is it? There are `n − k + 1` windows, and each one does `k` inserts. That is `(n − k + 1) · k` inserts. For `k = 1` that is only `n`. For `k = n` it is also `n`. The worst case is in the middle: `n = 8 · 10^4` and `k = 4 · 10^4` give about `4 · 10^4 · 4 · 10^4 = 1.6 · 10^9` inserts into a hash set. Each insert computes a hash, finds a bucket and compares keys, so this takes many seconds even in C++. The limit is 1 second, so this program gets Time Limit Exceeded on the large tests.

It is still useful. On small tests it is so simple that we trust it, and we use it to check the fast solution.

A tempting fix is to keep 1 set and slide it: add the new code, and erase the code that leaves. Let's try it on Example 1. The 1st window gives the set {5, 8}, size 2. Correct. Now box 4 (code 3) joins and box 1 (code 5) leaves. We add 3 and erase 5. The set becomes {8, 3}, size 2. **But this gives the wrong answer!** The 2nd window is 5, 8, 3, and the right answer is 3. The 5 at box 2 is still inside the window, but the set had only 1 copy of 5, so erasing it threw away a code that is still there. A set knows "is this code present?" but not "how many copies?". That is why we need counts.

### Optimal

Keep a hash map `cnt` from code to count, for the current window only.

```
cnt = empty map
for i = 0 to n - 1:
    cnt[code[i]] += 1                  # code i joins
    if i >= k:
        y = code[i - k]                # code i - k leaves
        cnt[y] -= 1
        if cnt[y] == 0:
            erase y from cnt
    if i >= k - 1:
        print size of cnt              # the window is boxes i - k + 1 .. i
```

The index `i` is the right end of the window. When `i = k − 1` the window is full for the 1st time, so from then on we print. When `i ≥ k`, the window has just become 1 too long, so the code at index `i − k` leaves. Let's check with `k = 3`: at `i = 3` the code at index 0 leaves, and the window is indexes 1, 2, 3. Right.

Each step does at most 1 insert, 1 lookup and 1 erase. A hash map does each of these in O(1) time on average: it hashes the key to pick a bucket and only looks inside that bucket. So the whole loop is O(n) on average, about 8 · 10^4 steps of a few operations each.

Now let's look closely at each language, because this chapter is about using the library well.

**C++: `unordered_map<int, int>`.** Adding is `cnt[a[i]]++`. Here `operator[]` is the right tool: if the code is missing, it creates the key with value 0, and then `++` makes it 1. That is exactly what we want for a write. For the code that leaves, we use `find`:

```cpp
auto it = cnt.find(a[i - k]);
if (--it->second == 0) cnt.erase(it);
```

`find` returns an iterator to the entry. We lower the count through the iterator and erase through the same iterator, so the key is hashed only once. The leaving code is always in the map, because it joined `k` steps earlier and its count is at least 1, so `it` is never `end()` here.

> **Note:** In C++, `cnt[key]` is never a harmless read. If the key is missing, it **inserts** the key with value 0. So a check like `if (cnt[y] == 0)` on a missing code quietly adds `y` to the map, and `cnt.size()` grows by 1. To only look, use `cnt.find(y)` or `cnt.count(y)`. Use `[]` only when you mean to write.

**Java: `HashMap<Integer, Integer>`.** Adding is `cnt.merge(a[i], 1, Integer::sum)`: if the key is missing it stores 1, else it stores the old count plus 1. For the leaving code we read its count, and then either remove the key or store the smaller count:

```java
int c = cnt.get(y) - 1;
if (c == 0) cnt.remove(y);
else cnt.put(y, c);
```

`cnt.get(y)` is safe here because `y` is surely in the map. If you were not sure, `cnt.getOrDefault(y, 0)` avoids a `NullPointerException` when Java unboxes a missing `null` into an `int`. A shorter way is `cnt.computeIfPresent(y, (key, c) -> c == 1 ? null : c - 1)`: when the function returns `null`, Java removes the key.

**Python: `dict`.** `cnt[x] = cnt.get(x, 0) + 1` adds, and `del cnt[y]` erases. `len(cnt)` is the answer. (`collections.Counter` works too, but note that it keeps a key whose count drops to 0, so you still need `del`.)

**JavaScript: `Map`.** `cnt.set(x, (cnt.get(x) || 0) + 1)` adds, `cnt.delete(y)` erases, and `cnt.size` is the answer. Codes are at most 10^9, far below 2^53, so plain numbers are exact keys.

Here is the second tempting wrong turn, and it looks almost right. Someone keeps the counts, lowers the count of the leaving code, and prints `cnt.size()`, but never erases a key. Let's run it on Example 1. Look at `i = 4`, the 4th window. It is 8, 3, 8, and the map holds 5 with count 0, 8 with count 2 and 3 with count 1. The size is 3, but the right answer is 2. The key 5 is a ghost: its count is 0, so it is not in the window, but the map still has the key, and `size()` counts keys, not counts above 0. The counts are all correct; only the final question asks the wrong thing.

> **Note:** "Number of keys" and "number of keys with a count above 0" are the same only if you erase a key when its count reaches 0. Either erase at 0, or keep a separate counter `distinct` that goes up when a count becomes 1 and down when a count becomes 0. Both are correct; erasing also keeps the map small.

**C has no hash map.** The C reference gives every code a small id first. It copies the codes, sorts the copy, removes repeats, and then finds each code's position in that sorted list with binary search. Now ids run from 0 to `m − 1`, where `m` is the number of different codes, and a plain array `cnt[id]` plays the role of the map. It keeps the counter `distinct` from the note above. This costs O(n log n) for the sort, which is still fast. In C++ or Java you could do the same, but the hash map is simpler.

Let's check the plan once more on Example 3: `k = 5`, codes `6 2 6 2 6`. Nothing ever leaves, because `i` never reaches 5. At `i = 4` the window is full and the map is {6: 3, 2: 2}. Its size is 2, and we print 1 number: 2. Correct.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the loop add the new code **before** it removes the old one? (Either order works, as long as the window has the right `k` codes when you print.)
- Is the leaving code `a[i − k]`, and does it leave only when `i ≥ k`?
- Do we start printing at `i = k − 1`, so there are exactly `n − k + 1` numbers?
- When a count drops to 0, is the key erased?
- In C++, is every read done with `find` or `count`, never with `cnt[y]`?
- Is the output built in 1 string and printed once, all on 1 line?

[[code-tabs]]

The C++ and Java code have the same 3 parts: read, slide, print. In C++ the reader takes the whole input with 1 `fread` and pulls numbers out of the buffer. `cnt.reserve(2 * k + 16)` asks for enough buckets up front, so the map does not have to grow and rehash many times while the window fills. The answers go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads bytes and builds each number digit by digit, and a `StringBuilder` collects the output for 1 `print`. The `HashMap` gets an initial capacity for the same reason as `reserve`.

> **Note:** We print the answers in window order, left to right, because we compute them in that order. We never walk over the map to print anything, so the order in which a hash map keeps its keys does not matter here. It is not sorted and it can change between runs, so never print by iterating a hash map when the order matters.

## Testing / Reflection

Let's run the code on Example 1 and watch the map. We stop each time a code is erased and each time a window is complete.

[[visual:windows-dry-run]]

At `i = 2` the 1st window is full: the map is {5: 2, 8: 1}, size 2. At `i = 3` code 3 joins and code 5 leaves. Its count drops from 2 to 1, so 5 stays, and the size is 3. At `i = 4` code 8 joins and the other 5 leaves; now 5 reaches 0 and is erased. The map is {8: 2, 3: 1}, size 2. At `i = 5` code 1 joins and an 8 leaves, but 1 copy of 8 remains, so the size is 3. At `i = 6` another 1 joins and code 3 leaves at count 0 and is erased. The map is {8: 1, 1: 2}, size 2. The output is 2 3 2 3 2.

**Time complexity:** O(n) on average. Each of the `n` steps does at most 1 insert, 1 lookup and 1 erase, and each is O(1) on average in a hash map. Reading and printing are O(n). The C version is O(n log n) because of the sort.

**Space complexity:** O(k) for the map, because it never holds more than `k` keys, plus O(n) for the codes and the output.

Interesting observations:

- **A set answers "is it here?"; a map of counts answers "how many are here?".** When things can leave, you usually need the counts.
- **Erase at 0 keeps size() honest.** The size of a map is a count of keys, not of keys that matter.
- **The sliding window turns `(n − k + 1) · k` work into `n` updates**, because neighbouring windows share `k − 1` codes.

How we tested it:

- The brute force, which builds a fresh set per window, checked every small test.
- Tests with `n = 8 · 10^4` and `k = 4 · 10^4` catch the fresh set per window: that is where `(n − k + 1) · k` is largest.
- Almost every test has a code that leaves the window for good, which catches the map that never erases.
- Tests with `k = 1`, `k = n`, all codes equal, all codes different and long runs of 1 code cover the edges.

Common mistakes:

- Rebuilding a set for every window.
- Sliding a set instead of a map of counts, so a code with a copy still inside is lost.
- Not erasing a key at count 0, so `size()` is too big.
- Reading with `cnt[y]` in C++, which inserts the key.
- Printing `n − k` or `n − k + 2` numbers because the start of the loop is off by 1.

Related problems in this chapter: `duplicate-within-k` (a window where you ask whether any code repeats) and `longest-distinct-streak` (a window that grows and shrinks so that no code repeats).

Interview follow-ups:

- **What if we want only the largest answer over all windows?** Run the same loop and keep the maximum of `cnt.size()` instead of printing every value.
- **What if a window must have all codes different, and we want to know how many windows do?** A window has all `k` codes different exactly when the size of the map equals `k`. Count those windows.
- **What if the codes were small, say at most 10^5?** Then a plain array of counts works and is faster than a hash map. Keep a `distinct` counter as in the C reference.
- **What if we want the number of codes that appear exactly once in each window?** Keep a counter `ones`. When a count goes from 0 to 1, add 1; from 1 to 2, subtract 1; from 2 to 1, add 1; from 1 to 0, subtract 1.
- **What if the codes arrive 1 by 1, and the full list never fits in memory?** Keep the last `k` codes in a queue (a ring of `k` slots) together with the map. When a code arrives, push it and, if the queue holds more than `k`, pop the oldest and lower its count.

**Revision card:** slide a window of `k` with a hash map of counts: add the code at `i`, remove the code at `i − k` and erase it at count 0, then print the map's size; O(n) on average. Never rebuild a set per window, never slide a plain set, never keep ghost keys with count 0.

**When a window moves 1 step, update only the code that leaves and the code that joins, and keep only keys that are really there.**
