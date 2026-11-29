## Problem

**The register has `n` entries of a name and a phone number, in the order they were written. A later entry for the same name replaces the old number. Then `q` delivery people ask for a name: print that name's latest number, or `NOT FOUND`.**

```
Input:
5 4
ravi 9876543210
meena 9123456780
ravi 8800112233
arjun 7012345678
meena 6000000001
ravi
kiran
meena
arjun

Output:
8800112233
NOT FOUND
6000000001
7012345678
```

Ravi and Meena each changed their number once, so their second entries count. Kiran never wrote anything in the register.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The register can list a name more than once. The **last** entry for a name is its number now. The earlier entries are old numbers.

Break the statement into parts:

- **Save each entry**: name → number. If the name is already saved, overwrite its number.
- **Answer each query**: look the name up.
- **Print the number, or `NOT FOUND`** when the name was never saved.

The shape of the solution:

```
entries -> a map from name to latest number -> one lookup per query
```

### Questions about the input

- How many entries and queries? **1 to 2 · 10^4 each.**
- What is a name? **1 to 10 lowercase letters.** Names are compared exactly: `ab` and `abc` are different people.
- What is a number? **10 digits, starting with 6, 7, 8 or 9.** We never add or compare numbers, so we keep them as strings.

### Questions about the output

- One line per query, in the order of the queries. Each line is a number or the 2 words `NOT FOUND`.

## Coming Up With The Solution

Let's answer some queries by hand.

**Example 1:** the sample above → `8800112233`, `NOT FOUND`, `6000000001`, `7012345678`.

**Why this example?** It has both kinds of update (Ravi and Meena) and a name that is missing (Kiran). A program that keeps the first number prints 9876543210 for Ravi.

**Example 2:** 1 entry `x 9999999999`, queries `x` and `y` → `9999999999`, `NOT FOUND`.

**Why this example?** The smallest register, with names of 1 letter. One query hits, one misses.

**Example 3:** entries `anu 6123456789`, `bala 7123456789`; queries `chinnu`, `chinnu`, `anu` → `NOT FOUND`, `NOT FOUND`, `6123456789`.

**Why this example?** The same missing name is asked 2 times. Asking about a name must not change the register. If the first query secretly saved Chinnu with an empty number, the second query would find it.

Observations:

- Every query asks "what is stored under this key?". That is the job of a map: a hash map stores key → value pairs and finds a key in O(1) on average.
- Saving in order and overwriting gives the latest number for free. No timestamps are needed.
- A lookup must only read. It must never add a name.

### Brute force

For each query, walk through all `n` entries from the top, and remember the number of the last entry with that name.

```
for each query name:
    answer = NOT FOUND
    for each entry (nm, num) in order:
        if nm == name: answer = num
    print answer
```

This is correct: the last match wins. It costs O(n · q) string comparisons, 4 · 10^8 at the limits. That is too slow for comfort, and it gets worse fast as the register grows.

### Optimal

Build a hash map once, then answer each query with 1 lookup.

```
book = empty map
for each entry (name, num): book[name] = num
for each query name:
    if name is in book: print book[name]
    else: print NOT FOUND
```

Each save and each lookup is O(1) on average, so the whole program is O(n + q). Strings are hashed letter by letter, so 1 operation really costs O(length of the name), at most 10 letters here. In the worst case many keys share a slot and an operation becomes O(n); a later chapter shows how such inputs are built and how to defend.

- **C++:** `unordered_map<string, string> book;`. Saving with `book[name] = num;` is right: `[]` creates the name if it is new and then the assignment overwrites the number. For lookups use `auto it = book.find(name);` and compare `it` with `book.end()`. `book.count(name)` also only reads.
- **Java:** `HashMap<String, String> book = new HashMap<>();`. `book.put(name, num)` overwrites an old value. `book.get(name)` returns `null` for a missing name and adds nothing. `getOrDefault(name, "NOT FOUND")` does the same in 1 call.

Now the tempting wrong turn. A student knows that `[]` reads a map in C++, so the lookup becomes `string num = book[name];` and then `if (book.count(name))`. **But this gives the wrong answer!** For a missing name, `book[name]` **inserts** the name with an empty string. After that, `count` returns 1, so the program prints an empty line where `NOT FOUND` should be. On example 3 both Chinnu queries print empty lines.

> **Note:** In C++, `m[key]` is not a pure read. On a missing key it creates the key with a default value (an empty string, or 0 for numbers). Use `find` or `count` to ask, and use `[]` only when you mean to create or change.

The second wrong turn is about updates. In Java, `putIfAbsent(name, num)` sounds safe, and in C++ `book.insert({name, num})` looks like a normal save. Both do nothing when the name is already there, so the **first** number stays. On example 1 that prints 9876543210 for Ravi and 9123456780 for Meena.

> **Note:** Know which call overwrites. C++ `m[k] = v` and `insert_or_assign` overwrite; `insert` and `emplace` do not. Java `put` overwrites; `putIfAbsent` does not.

## Writing The Solution

Sanity checks first:

- Does a later entry overwrite the old number?
- Does a lookup only read, so a missing name stays missing?
- Is the output one line per query, in query order?

[[code-tabs]]

C++ saves with `book[name] = num` and looks up with `find`. Java uses `put` and `get` and checks for `null`. Python uses a `dict` with `get`. JavaScript uses a `Map`. C has no hash map in its library, so it builds a small one: 2^16 slots with open addressing, keyed by the name.

## Testing / Reflection

Let's run the code on the first sample. Watch Ravi's and Meena's numbers get replaced, then the 4 queries: 3 hits and 1 miss.

[[visual:phonebook-dry-run]]

**Time complexity:** O(n + q) on average, counting each name's hash as O(1) because names have at most 10 letters. The brute force was O(n · q).

**Space complexity:** O(n) for the map.

Interesting observations:

- **Overwriting is how a map keeps "the latest".** Process the entries in order and the last write wins.
- **Reading must not write.** The difference between `find` and `[]` is invisible until a missing key shows up.
- **Numbers that are labels stay strings.** Phone numbers, roll numbers and PIN codes are never added, so a string is safer than a number type.

Common mistakes:

- Looking up with `m[name]` in C++, which inserts missing names.
- Using `putIfAbsent` or `insert`, which keep the first number.
- Storing a 10-digit number in an `int`, which stops at about 2.1 · 10^9.

Related problems in this chapter: `vote-tally-winner` (a map from name to a count instead of a number) and `map-api-trace` (which map calls insert, overwrite or only read).

Interview follow-ups:

- **What if a query should also show how many times the number changed?** Store a pair (number, changes) as the value, and add 1 to `changes` on every overwrite.
- **What if queries ask for every name that starts with some letters?** A hash map cannot answer that, because it has no order. A sorted map (`map` in C++, `TreeMap` in Java) or a trie can.

**Revision card:** name → latest number: save with `m[name] = num` (Java `put`), look up with `find` / `count` (Java `get`, `null` check). O(n + q) average. `m[name]` on lookup inserts an empty number (WA); `insert` / `putIfAbsent` keep the first number (WA).

**Write with `[]`, read with `find`.**
