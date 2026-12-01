## Problem

**There are `n` ballot slips, each with 1 candidate's name. Print the candidate with the most votes and their number of votes. If several candidates share the top count, the name that comes first in dictionary order wins.**

```
Input:
7
mohan
asha
mohan
birju
asha
asha
mohan

Output:
asha 3
```

Mohan and Asha both have 3 votes. "asha" comes before "mohan" in dictionary order, so Asha wins, even though Mohan's name was read out first.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The tie rule is about the **names**, not about time. Who got a vote first, or whose slip was on top of the pile, does not matter.

Break the statement into parts:

- **Count the votes of each name.**
- **Find the largest count.**
- **Among the names with that count, take the smallest name.**
- **Print the name, a space and the count.**

The shape of the solution:

```
slips -> a map name -> count -> the best (count, name) by the rule
```

### Questions about the input

- How many slips? **1 to 10^5.**
- What is a name? **1 to 10 lowercase letters.** "Dictionary order" is then plain string comparison: `<` in C++, `compareTo` in Java.
- How many candidates? **Any number from 1 to `n`.** Every slip could even have a different name.

### Questions about the output

- One line: the winner's name, a space, and the winner's votes.

## Coming Up With The Solution

Let's count some elections by hand.

**Example 1:** kavya rohit kavya zoya kavya rohit → `kavya 3`.

**Why this example?** A clear winner: Kavya has 3, Rohit 2, Zoya 1. No tie rule is needed, so any correct counting gives the answer.

**Example 2:** mohan asha mohan birju asha asha mohan → `asha 3`.

**Why this example?** A tie at the top, where the first name read out is not the smallest. A program that breaks ties by "first seen" prints `mohan 3`.

**Example 3:** z → `z 1`.

**Why this example?** 1 slip, a name of 1 letter. The winner has just 1 vote.

Observations:

- We need a count per name: "add 1 to this name's count". That is a map from name to count.
- The winner depends only on the counts and the names, never on the order of the slips.
- So the choice must be made by a rule that looks at (count, name). The order in which we walk the map must not matter.

### Brute force

Take each different name in sorted order. Count its votes by scanning all the slips. Keep it if its count is strictly larger than the best so far.

```
best = none, bestCount = 0
for each different name x, in sorted order:
    c = number of slips equal to x
    if c > bestCount: best = x, bestCount = c
print best, bestCount
```

Trying names in sorted order with a strict `>` keeps the smallest name on a tie. This is correct, but with `d` different names it scans the slips `d` times: O(n · d). If every slip is different, that is 10^10 steps.

### Optimal

Count everything in 1 pass with a hash map, then walk the map once and compare with the full rule.

```
count = empty map
for each slip name: count[name] = count[name] + 1
best = none, bestCount = 0
for each (name, c) in count, in any order:
    if c > bestCount or (c == bestCount and name < best):
        best = name, bestCount = c
print best, bestCount
```

Each update is O(1) on average, and the final walk is O(d). The whole program is O(n) on average.

- **C++:** `unordered_map<string, int> count;` and `count[name]++`. Here `[]` is exactly right: a new name is created with 0 and then becomes 1. Then walk with `for (const auto& [name, c] : count)` and compare `c` and `name` with the rule.
- **Java:** `HashMap<String, Integer> count;` and `count.merge(name, 1, Integer::sum)`. `merge` puts 1 for a new name and adds 1 for an old one. `count.getOrDefault(name, 0) + 1` with `put` works too. The counts are boxed `Integer` objects; compare them after unboxing to `int`, because `==` on 2 `Integer` objects compares objects, not values, once the values pass 127.

Now the tempting wrong turn. "The map already has every candidate, so walk it and keep the first one with the most votes." **But this gives the wrong answer!** `unordered_map` and `HashMap` list their keys in an order that comes from the hash table, not from the alphabet and not from the slips. On our tests this program often prints a name that is not the smallest, for example `zeta 2` for the slips alpha zeta alpha zeta. Worse, the same code can give a different answer on another compiler.

> **Note:** Never print or choose in hash-map order when the order matters. Either write the tie rule into the comparison, or copy the keys out and sort them.

The second wrong turn is "first seen wins". It keeps a list of names in the order they first appeared and takes the first one with the top count. That is a real, fixed order, but it is the wrong one. On example 2 Mohan appears first, so it prints `mohan 3`.

> **Note:** Python's `dict` and Java's `LinkedHashMap` do keep insertion order. That is "first seen" order, so they still need the tie rule.

## Writing The Solution

Sanity checks first:

- Does each slip add exactly 1 to its name's count?
- Does the choice compare the count first and then the name?
- Is the result the same if you shuffle the slips?

[[code-tabs]]

C++ counts with `count[name]++` and compares with `c > best_c || (c == best_c && name < best)`. Java uses `merge` and `compareTo`. Python uses a `dict` with `get(name, 0) + 1`. JavaScript uses a `Map`, and its `<` on strings gives the same order for lowercase names. C has no hash map in its library, so it builds a small one over 2^18 slots and compares names with `strcmp`.

## Testing / Reflection

Let's run the code on the second sample. Watch the 7 votes being counted, then the walk over the map: Mohan leads first, and Asha takes the lead on the tie because her name is smaller.

[[visual:vote-tally-dry-run]]

**Time complexity:** O(n) on average: 1 map update per slip and 1 walk over the `d` names. The brute force was O(n · d).

**Space complexity:** O(d) for the map.

Interesting observations:

- **`[]` is the right tool for counting.** Creating a missing key with 0 is exactly what a counter wants. In a pure lookup it would be a bug.
- **A full rule makes the walk order harmless.** With "more votes, then smaller name", every order of the map gives the same winner.
- **Ties are where hidden bugs live.** Example 1 passes with almost any code; example 2 does not.

Common mistakes:

- Keeping the first name with the top count in hash-map order.
- Breaking ties by who was seen first.
- Comparing 2 Java `Integer` counts with `==`.

Related problems in this chapter: `phonebook-lookup` (a map that stores a value instead of a count) and `frequency-of-frequencies` (a second map built on top of the counts).

Interview follow-ups:

- **What if we must print the full table, sorted by votes and then by name?** Copy the (name, count) pairs into a vector or list and sort with that comparator. Never print straight from the hash map.
- **What if the votes arrive live and we must show the leader after every slip?** Keep the current leader. After each update, compare only the changed name with the leader, because only its count changed. That is O(1) extra per slip.

**Revision card:** election winner: count with `count[name]++` (Java `merge(name, 1, Integer::sum)`), then 1 walk with `c > bestC || (c == bestC && name < best)`. O(n) average. Hash-map order on a tie (WA) and first seen on a tie (WA) both fail.

**Choose by the rule, never by the order of the map.**
