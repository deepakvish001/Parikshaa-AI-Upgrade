## Problem

**Given `q` shop names, print for each one the position of the first letter that appears exactly once in the name, or −1 if there is none.**

```
Input:
4
kolkata
pune
abab
racecar

Output:
2
1
-1
4
```

In "kolkata" the letter k comes 2 times and a comes 2 times, but o, l and t come once each. The first of them is o, at position 2. In "pune" every letter is unique, so the answer is the 1st letter, position 1. In "abab" every letter comes 2 times, so the answer is −1. In "racecar" only e is unique, at position 4.

## Understand The Problem

Let's not jump to code. The task sounds simple, but it hides 1 idea that decides everything. Let's read it slowly.

Break the statement into parts:

- **"Exactly once" is about the whole name.** A letter is unique only if it appears 1 time in the full name, from the 1st letter to the last. Looking at a part of the name is not enough.
- **"First" is about position.** Among all unique letters, we want the one that comes earliest in the name. Not the smallest letter in the alphabet.
- **Positions start at 1.** The 1st letter is position 1, not 0. This is easy to get wrong in code, where indexes start at 0.
- **There may be no unique letter.** Then we print −1.
- **Names use only the 26 lowercase letters a to z.** That is a very small set of keys.

The shape of the solution, before we know it:

```
read a name -> learn something about the whole name -> walk it again and pick the answer
```

> **Note:** Ask of every condition: "Can I check it while I am still reading, or only at the end?" Here "this letter appears exactly once" can change at the very last letter of the name. So you cannot finish deciding before you have seen the whole name.

### Questions about the input

- How many names? **From 1 to 10^4.**
- How long is a name? **At least 1 letter.** All names together have at most 5 · 10^5 letters. So 1 name can be 5 · 10^5 letters long.
- Which characters? **Only a to z.** No spaces inside a name, so every name is 1 word on its own line.

### Questions about the output

- How many lines? **`q`**, 1 per name, in the given order.
- What is on a line? **A position from 1 to the length of the name, or −1.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few names by hand.

**Example 1:** `kolkata` → `2`.

**Why this example?** The 1st letter, k, looks unique at first. It only turns out to repeat at position 4. Meanwhile o and l, which we already passed, are still unique. A program that forgets what it passed will miss o. We will see exactly such a program soon.

**Example 2:** `bbbbbbbbbbz` → `11`, and `zzzzzzzzzz` → `−1`.

**Why this example?** In the 1st name the only unique letter is the very last one, at position 11. Any method that walks the name once per position does the most work here. The 2nd name has no unique letter at all, so the answer is −1. It also shows that the same letter can be unique in 1 name and repeated in the next, so counts must start fresh for every name.

**Example 3:** `banana` → `1`, `madam` → `3`, `aa` → `−1`.

**Why this example?** In "banana" the 1st letter, b, is unique, so the answer is position 1. A program that prints the 0-based index prints 0 here. In "madam" the unique letter d sits in the exact middle, after 2 letters that repeat at the end. And "aa" is a short name with no answer.

What did we do by hand for "kolkata"? First we **counted** each letter in the whole name: k → 2, o → 1, l → 1, a → 2, t → 1. Only then did we walk the name from the left and stop at the 1st letter whose count is 1. That was o, at position 2.

Observations:

- The count of a letter is only final after the last letter of the name.
- So it takes 2 passes: pass 1 counts every letter; pass 2 walks from the left and stops at the 1st letter with count 1.
- Pass 2 needs a fast answer to "how many times does this letter appear?". That is a lookup in a frequency map.
- With only 26 possible letters, the map can be an array of 26 counts.

Why does pass 2 give the right answer? After pass 1, `cnt[c]` is the number of times letter `c` appears in the whole name. A position `i` holds a unique letter exactly when `cnt[s[i]] == 1`. Pass 2 checks positions 1, 2, 3 and so on in order, and stops at the first one that passes the check. So no earlier position can be unique, and the one it stops at is. If no position passes, there is no unique letter, and we print −1.

### Brute force

Let's first write something we are sure is correct. For each position, count by hand how many times its letter appears in the whole name. Stop at the first position whose letter is counted exactly once.

```
for each name s:
    answer = -1
    for i = 1 to len(s):
        times = number of j with s[j] == s[i]
        if times == 1:
            answer = i
            stop
    print answer
```

This is clearly correct; it is the definition written as code. Let's count its work on "bbbbbbbbbbz". Position 1 is b: walk all 11 letters, count 10. Position 2 is b again: walk all 11 letters again, count 10. The same happens for each of the 10 copies of b, and only position 11 gives count 1. That is 11 walks of 11 letters, about 121 steps, for a name of 11 letters. The method never remembers what it counted before. But each count walks the whole name again. For a name of length L whose only unique letter is the last, it does L counts of L steps each: L^2 steps. With L = 5 · 10^5 that is 2.5 · 10^11 steps. Even a fast library count, like Python's `s.count(ch)`, still walks the name every time, so it is just as slow in total. We keep the brute force for small tests, where we trust it to check the fast solution.

Now a tempting idea: can we do it in **1 pass**? Keep counts so far, and keep a "candidate": the first letter we have seen that has not repeated yet. When the candidate's letter shows up again, drop it and wait for the next new letter. Let's try it on "kolkata".

- k (position 1): new, so the candidate is k.
- o, l: new, but we already have a candidate, so nothing changes.
- k (position 4): the candidate's letter again. Drop it. The candidate is empty.
- a (position 5): new, so the candidate is a.
- t (position 6): new, the candidate stays a.
- a (position 7): the candidate's letter again. Drop it.

The name ends with no candidate, so this prints −1. **But this gives the wrong answer!** The right answer is 2, because o is unique. The trouble is that when k was dropped, the method only waited for **new** letters. It forgot that o and l, which it had already passed, were still unique. A single pass with only a counter and 1 candidate cannot go back. (There is a correct 1-pass method with a queue; we show it in the follow-ups.)

### Optimal

2 passes over each name, with a count for every letter.

```
for each name s:
    cnt = 26 zeros          # or an empty hash map
    for ch in s:
        cnt[ch] += 1        # pass 1: count
    answer = -1
    for i = 0 to len(s) - 1:
        if cnt[s[i]] == 1:  # pass 2: first letter with count 1
            answer = i + 1  # positions start at 1
            stop
    print answer
```

Each pass is 1 walk over the name, so a name of length L costs about 2L steps. For all names together that is at most about 10^6 steps. Very fast.

**Why an array of 26 is a hash map.** A hash map turns a key into a bucket number with a hash function, and keeps the value in that bucket. For lowercase letters the perfect hash is `ch − 'a'`: a → 0, b → 1, up to z → 25. No 2 letters share a bucket, so there are no collisions, and every lookup is 1 array read. That is why the C++, Java and C references use `int cnt[26]`. The Python and JavaScript references use a real map (`dict` and `Map`), and they are just as correct.

Now let's look at the map version in each language, because in the next problems the keys will not be letters.

**C++: `unordered_map<char, int>`.** Counting is `cnt[ch]++`. Writing with `[]` is fine: a missing key starts at 0 and becomes 1. For pass 2 we only want to read, so we use `find`:

```cpp
auto it = cnt.find(s[i]);
if (it != cnt.end() && it->second == 1) { /* found */ }
```

In this problem every letter of `s` is already in the map after pass 1, so `cnt[s[i]]` would not insert anything new. But make the read safe by habit. In the next problems you will look up keys that may be missing, and then `cnt[key]` quietly inserts the key with value 0.

> **Note:** In C++, `m[key]` on a missing key inserts it. That changes `m.size()` and can change later loops over the map. For a read, use `m.find(key)` (gives an iterator, or `end()`), `m.count(key)` (gives 0 or 1), or `m.at(key)` (throws if missing).

**Java: `HashMap<Character, Integer>`.** Counting is `cnt.merge(ch, 1, Integer::sum)`. Reading is `cnt.get(ch)`, or `cnt.getOrDefault(ch, 0)` when the key may be missing. Compare the count with `cnt.get(ch) == 1`: here Java unboxes the `Integer` to an `int` because the other side is the number 1, so the compare is by value.

> **Note:** In Java, never compare 2 boxed counts with `==`, like `cnt.get(a) == cnt.get(b)`. That compares 2 object references. It happens to work for small values (Java caches `Integer` objects from −128 to 127) and silently fails for bigger counts. Use `.equals`, or unbox first into `int`.

**Python:** `cnt = {}` and `cnt[ch] = cnt.get(ch, 0) + 1`, or simply `collections.Counter(s)`. **JavaScript:** a `Map`, with `cnt.get(ch) || 0` for a missing key.

**Start fresh for every name.** The counts of "kolkata" must not leak into "pune". The references make a new array or map inside the loop over names. If you reuse 1 hash map, call `cnt.clear()` before each name; forgetting it is a classic bug that passes the 1st name and fails the rest.

**The position.** Pass 2 works with a 0-based index `i`, but the answer is the position `i + 1`. Printing `i` is the second tempting wrong turn: on "pune" it prints 0, and on "kolkata" it prints 1, which points at k, a letter that repeats. Only the −1 lines would still be right.

Let's check the plan on "madam". Pass 1: m → 2, a → 2, d → 1. Pass 2: m has count 2, skip. a has count 2, skip. d has count 1, stop at index 2, print position 3. Correct.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does pass 2 start only after pass 1 has seen the **whole** name?
- Are the counts made fresh for every name?
- Does the answer print `i + 1`, not `i`?
- Is −1 printed when no letter has count 1?
- In C++, is the read done with `find`, `count` or an array, not by inserting with `[]`?
- Is the input read fast, and the output built in 1 string and printed once? There can be 10^4 lines.

[[code-tabs]]

The C++ and Java code have the same 3 parts for each name: count, scan, print. In C++ the reader takes the whole input with 1 `fread`, and each name is just a pointer into that buffer plus a length, so no string is copied. `int cnt[26] = {0}` is a fresh array of zeros for every name. The answers go into 1 `string` that is written with 1 `fwrite`. In Java a `DataInputStream` reads the letters of each name into 1 reused `byte[]`, and `new int[26]` gives fresh zeros. A `StringBuilder` collects the output for 1 `print`.

> **Note:** The cost of `new int[26]` or `int cnt[26] = {0}` is 26 steps per name, which is nothing. But a big array cleared for every name can be slow: clearing an array of 10^6 counts for each of 10^4 names is 10^10 steps. When keys are many and names are short, a hash map that holds only the keys you met, cleared with `clear()`, is the better tool.

## Testing / Reflection

Let's run the code on Example 1 and watch the counts for each name. We stop when pass 1 is done, when pass 2 finds a letter, and when the answer is stored.

[[visual:unique-dry-run]]

For "kolkata", pass 1 gives k → 2, o → 1, l → 1, a → 2, t → 1. Pass 2 skips k and stops at o, index 1, so it stores position 2. For "pune", every count is 1, so pass 2 stops at once and stores 1. For "abab", a → 2 and b → 2. Pass 2 finds nothing and stores −1. For "racecar", r → 2, a → 2, c → 2, e → 1. Pass 2 stops at e, index 3, and stores 4. The output is 2, 1, −1, 4.

**Time complexity:** O(L) for a name of length L: 2 passes, each with O(1) work per letter. For all names, O(total length), at most about 10^6 steps.

**Space complexity:** O(1) extra for the 26 counts (a hash map holds at most 26 keys here), plus the input and the output.

Interesting observations:

- **Some facts are only known at the end.** "Exactly once" needs the full count, so we count first and decide second. That 2-pass pattern comes back again and again.
- **A small key set makes the hash map an array.** With keys a to z, `ch − 'a'` is a perfect hash.
- **Reading must not change the map.** In C++ only `find`, `count` and `at` are pure reads.

How we tested it:

- The brute force, which counts every letter by hand, checked every small test.
- Names whose 1st letter repeats later while a passed letter stays unique catch the 1-pass candidate method.
- Names whose 1st letter is unique catch the 0-based print, which prints 0.
- A name of 5 · 10^5 letters whose only unique letter is the last catches the count-per-position method.
- Names with no unique letter, names of 1 letter and many short names cover the edges.

Common mistakes:

- Deciding in 1 pass, before the name has ended.
- Printing the index `i` instead of the position `i + 1`.
- Reusing counts from the previous name.
- Calling a full count, like `s.count(ch)`, for every position.
- Picking the smallest unique letter in the alphabet instead of the first by position.

Related problems in this chapter: `first-repeat-ticket` (the first value seen before, a 1-pass question) and `frequency-of-frequencies` (counting, and then counting the counts).

Interview follow-ups:

- **What if we want the last unique letter?** Same pass 1. In pass 2, walk from the right end and stop at the first letter with count 1.
- **What if the name can use any character, like capitals, digits and spaces?** Use an array of 256 counts for bytes, or a hash map from character to count. The 2-pass idea does not change.
- **What if the letters arrive 1 by 1, and after each one we must say the first unique letter so far?** Keep the counts and a queue of letters in the order they first came. After each letter, pop from the front while the front letter's count is more than 1. The front of the queue, if any, is the answer. Each letter is pushed once and popped once, so this is O(1) on average per letter. This is the correct version of the 1-pass idea: the queue remembers the letters that the broken method forgot. On "kolkata": after k, o, l the queue is k, o, l and the front is k. At the 2nd k, the count of k becomes 2, so we pop k, and the front is o. Then a, t and the 2nd a join or repeat, but o stays at the front with count 1. The answer after the last letter is o, the same as the 2-pass method.
- **What if we want the k-th unique letter?** In pass 2, count the letters with count 1 and stop at the k-th one.
- **What if we want the first letter that repeats, the one whose 2nd copy comes earliest?** That needs only 1 pass with a set: the first letter you meet that is already in the set.

**Revision card:** first unique letter = 2 passes with a frequency map (26 counts for a to z, or a hash map): count the whole name, then walk from the left and stop at the first count 1; print `i + 1` or −1; O(L). Never decide in 1 pass with a single candidate, never print the 0-based index, never reuse counts across names.

**When the condition depends on the whole input, count everything first, and only then walk again to choose.**
