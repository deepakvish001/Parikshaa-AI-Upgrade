## Problem

**Rank `n` teams: more puzzles solved first, then less penalty first, then the name in dictionary order. Print the names from the top of the board.**

```
Input:
5
4 210 meera
6 300 diya
4 180 kabir
6 300 arjun
2 50 rohan

Output:
arjun
diya
kabir
meera
rohan
```

2 teams solved 6 puzzles, diya and arjun, and both have penalty 300. The first 2 rules cannot separate them, so the name decides, and arjun comes first. Next, kabir and meera solved 4 each; kabir has less penalty, 180 against 210, so kabir is higher. rohan solved only 2 and is last.

## Understand The Problem

Let's not jump to code. Sorting is one library call, so the whole problem is the **rule**: which of 2 teams goes higher. Let's read the rule slowly.

Break the statement into parts:

- **A team is 3 values that belong together.** Solved, penalty and name. If we sort them apart, we lose which name had which score.
- **The rule has 3 levels.** First solved. Only when solved is equal, penalty. Only when both are equal, name.
- **The 3 levels do not all point the same way.** For solved, the **bigger** number wins. For penalty, the **smaller** number wins. For the name, the one that comes **first** in dictionary order wins.
- **Every name is different.** So the rule always decides, and the board has exactly one order.

The shape of the solution, before we know it:

```
read n teams -> make each team 1 value that knows the rule -> sort -> print the names
```

> **Note:** In an interview, say the direction of every key out loud: "solved descending, penalty ascending, name ascending". Most ranking bugs are 1 key going the wrong way, and saying it makes you check each one.

### Questions about the input

- How many teams? **From 1 to 5 · 10^4.**
- How big is solved? **From 0 to 12.** A team can solve nothing.
- How big is penalty? **From 0 to 10^5.** It fits in an `int`, and we only compare it, so nothing overflows.
- What do names look like? **1 to 8 lowercase letters, all different.** No capitals, no digits, no spaces. That keeps dictionary order simple, as we will see.

### Questions about the output

- How many lines? **`n`**, 1 name per line.
- Is the order unique? **Yes**, because 2 teams always differ at least in their names.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's rank a few small boards by hand.

**Example 1:** `4 210 meera`, `6 300 diya`, `4 180 kabir`, `6 300 arjun`, `2 50 rohan` → `arjun diya kabir meera rohan`.

**Why this example?** It uses all 3 levels. The solved values 6, 4 and 2 split the teams into groups. Inside the group with 4, the penalty decides. Inside the group with 6, solved and penalty are both equal, so the name decides. And diya comes before arjun in the input, so the input order is not the answer.

**Example 2:** `3 20 tara`, `5 900 om`, `3 15 zain` → `om zain tara`.

**Why this example?** om has a huge penalty but is still first, because solved is checked first. Then tara and zain tie on solved, and zain has the smaller penalty, so zain goes first, even though tara comes first by name. This example breaks any rule that uses the levels in the wrong order or in the wrong direction.

**Example 3:** `2 100 ab`, `2 100 b`, `2 100 abc`, `2 100 a` → `a ab abc b`.

**Why this example?** Only the names decide here. It shows the 2 parts of dictionary order. Compare letter by letter; the first different letter decides, so `abc` comes before `b`. And when one name is the start of the other, the shorter one comes first, so `a` before `ab` before `abc`.

What did we do by hand each time? We took 2 teams and asked: **who is higher?** Compare solved: if different, the bigger one is higher, done. Else compare penalty: the smaller one is higher. Else compare names. Exactly like a dictionary orders words, but with "words" made of 3 parts. This is called **lexicographic order**.

Observations:

- A sort needs only one thing from us: a rule that says whether team `a` goes before team `b`.
- The rule looks at the 3 values in a fixed order and stops at the first one that differs.
- 2 of the levels go "small first" and 1 goes "big first". If we can make all 3 go "small first", the language's built-in order for tuples does the whole job.

### Brute force

The plain way is how you would fill the board by hand. Look at all teams, find the best one, write its name, cross it out, and repeat.

```
while teams are left:
    best = the first team left
    for each team t left:
        if t ranks higher than best:    # solved, then penalty, then name
            best = t
    print best's name and remove it
```

This is **selection sort**. It is clearly correct: every time it prints the team that belongs next on the board.

It needs about n · (n − 1) / 2 comparisons. For n = 5 · 10^4 that is about 1.25 · 10^9 comparisons, each comparing up to 3 values, 1 of them a string. In Python that takes minutes. It is still useful: on small tests we trust it to check the fast solution.

### Optimal

Library sort does about n · log2(n) comparisons. For n = 5 · 10^4, log2(n) is about 16, so that is about 8 · 10^5 comparisons instead of 1.25 · 10^9. We only have to tell it our rule.

**The trick: flip solved.** A tuple, or a pair, compares field by field, always from small to big. That fits penalty (small first) and name (first in the dictionary first). It does not fit solved, where big goes first. So store **−solved** instead. If team A solved 6 and team B solved 4, the keys are −6 and −4, and −6 < −4. The team with more puzzles now has the **smaller** key, so it comes first in a small-to-big sort. One minus sign turns "big first" into "small first", and now all 3 levels point the same way.

So each team becomes the key **(−solved, penalty, name)**, and we sort the keys.

**C++: `tuple`.** The chapter's container for a few values of different types is `tuple`. `tuple<int, int, string>` holds the 3 parts. Its `operator<` already compares field 1, then field 2, then field 3. So:

```cpp
vector<tuple<int, int, string>> rows;
rows.emplace_back(-solved, penalty, name);
sort(rows.begin(), rows.end());
```

and we print the 3rd field of each tuple. `emplace_back` builds the tuple right inside the vector. Reading a tuple back is easiest with C++17's structured bindings: `for (const auto& [neg, penalty, name] : rows)`.

Which C++ container fits 1 team best? There are 3 choices, and all cost the same at run time. A `pair` holds only 2 values; you could nest it as `pair<int, pair<int, string>>`, but reading `x.second.first` is easy to get wrong. A `tuple` holds any number of values and compares them in order for free, but its fields have no names: you read them with `get<0>(t)` or a structured binding. A `struct` has clear field names, but you must write its `operator<` yourself. For a short key used only to sort, `tuple` is the natural pick.

If you prefer a named `struct Team` with fields, there is a short way to write its rule with the same tuple logic: `std::tie`. It makes a tuple of references on the spot:

```cpp
bool operator<(const Team& o) const {
    return tie(o.solved, penalty, name) < tie(solved, o.penalty, o.name);
}
```

Look closely at the first field: `o.solved` is on the left and `solved` on the right. Swapping the 2 sides for 1 field turns that field around, just like the minus sign.

**Java: `record` with `compareTo`.** Java has no general tuple. The chapter's tool is a `record`: a small class whose fields never change, where Java writes the constructor and the getters for us. We make it `Comparable` and write the rule in 3 steps:

```java
record Team(int solved, int penalty, String name) implements Comparable<Team> {
    public int compareTo(Team o) {
        if (solved != o.solved) return Integer.compare(o.solved, solved);   // big first
        if (penalty != o.penalty) return Integer.compare(penalty, o.penalty);
        return name.compareTo(o.name);
    }
}
```

`compareTo` must return a negative number when `this` goes first. `Integer.compare(o.solved, solved)` has the 2 sides swapped, which turns solved around, just like `tie` in C++. Then `Arrays.sort(teams)` uses this rule. Java can also build the same rule as a chain, `Comparator.comparingInt(Team::solved).reversed().thenComparingInt(...)`. The next chapter covers comparators like that; here the 3-step `compareTo` is clear and enough.

**Python and JavaScript.** Python tuples compare like C++ tuples, so the key `(-solved, penalty, name)` and `rows.sort()` are the whole solution. JavaScript's sort takes a function that returns a negative, 0 or a positive number. `b.solved - a.solved` puts more solved first; `a.penalty - b.penalty` puts less penalty first. For names, the reference returns −1, 1 or 0 from `<` and `>`.

**Why is the minus sign safe?** Solved is at most 12, so −solved is never smaller than −12. In general, negating is safe for any value except the very smallest `int`, −2147483648, whose negative does not fit. When values can be that small, swap the 2 sides instead, as `tie` and `Integer.compare` do.

**Dictionary order for names.** `std::string`'s `<`, Java's `compareTo` and Python's `<` all compare letter codes from left to right. The first different letter decides; if one name runs out first, the shorter one comes first. Because the names are only lowercase letters, all 3 languages agree. With capitals mixed in, `"Zoya" < "anu"` would be true, because every capital letter has a smaller code than every lowercase letter. Real systems lowercase both names first.

Let's check the rule on Example 2. The keys are (−3, 20, tara), (−5, 900, om) and (−3, 15, zain). Sorted from small to big: (−5, 900, om) first, because −5 is the smallest first field. Then (−3, 15, zain) and (−3, 20, tara): the first fields tie, and 15 < 20. So the board is om, zain, tara. Correct.

Now the tempting wrong turns. The first one is to sort by (solved, penalty, name) with no minus sign, because "the rule says solved, then penalty, then name". **But this gives the wrong answer!** The sort goes small to big, so the team with the **fewest** puzzles lands on top. Example 1 comes out as rohan, kabir, meera, arjun, diya: the board upside down at the first level, while the other 2 levels still go the right way. It is not even the board read backwards, which makes the bug confusing to spot.

The second wrong turn is to flip too much. Someone who has just learned the minus trick writes (−solved, −penalty, name). Now, among teams with equal solved, the one with **more** penalty goes first. In Example 2 that prints om, tara, zain. Every key needs its own direction; flip only the ones that go "big first".

The third wrong turn is to stop after 2 levels. In Java a `compareTo` that checks solved and penalty and then returns 0 looks finished. But for arjun and diya, both 6 and 300, it says "equal". `Arrays.sort` on objects is **stable**: equal items keep their input order. So diya, who came first in the input, stays first, and the board is wrong. In C++ `sort` is not even stable, so the order of such ties could be anything. A rule with a missing level is a wrong rule.

> **Note:** "Stable" means equal items keep their input order. Never rely on stability to settle ties the statement defines. Put every level of the rule into the key or the compare function.

## Writing The Solution

If the rule is clear, the code is short. Sanity checks first:

- Is solved flipped (−solved, or the 2 sides swapped), and **only** solved?
- Is the order of the levels **solved, then penalty, then name**?
- Does the rule ever return "equal" for 2 different teams? It must not: the name is the last level.
- In C++, is the key a `tuple<int, int, string>` in exactly that order?
- In Java, does `compareTo` use `Integer.compare` and `String.compareTo`, never a subtraction?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match: read 3 values, build 1 key or 1 record, sort, print the names. In C++ each tuple stores its `string` inside the vector, so a swap during the sort moves the string's small handle, not its letters one by one. In Java the array holds references to `Team` records, and the sort only moves references. In C, the reference uses a `struct` with a `char name[9]` (8 letters plus the closing `'\0'`), and a `qsort` compare function that checks the 3 levels with `strcmp` at the end.

> **Note:** In C++, `sort` needs a rule that is **strict**: for 2 equal items, `a < b` and `b < a` must both be false. Tuple's `<` and `tie(...) < tie(...)` are strict. A hand-written rule with `<=` is not, and it can make `sort` crash.

## Testing / Reflection

Let's run the code on 4 teams: `3 50 ravi`, `5 90 anu`, `3 50 dev` and `5 70 zoya`. We watch each key being stored, the sort, and the board.

[[visual:ranking-dry-run]]

The keys are (−3, 50, ravi), (−5, 90, anu), (−3, 50, dev) and (−5, 70, zoya). After the sort, the 2 keys with −5 come first, and 70 < 90 puts zoya above anu. The 2 keys with −3 tie on penalty 50 too, so the names decide: dev before ravi. The board is zoya, anu, dev, ravi.

**Time complexity:** O(n log n) comparisons for the sort, about 8 · 10^5 for n = 5 · 10^4. Each comparison looks at 2 numbers and at most 8 letters, so it is O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the keys and the output.

Interesting observations:

- **One minus sign aligns the directions.** After flipping solved, all 3 levels go "small first", and the built-in tuple order is exactly our rule.
- **The key is the whole problem.** Every wrong solution sorts correctly; it just sorts by a wrong key.
- **Containers carry the rule.** A `tuple` (C++) or a `record` with `compareTo` (Java) keeps the 3 values together and knows how to compare them.

How we tested it:

- The brute force, a plain selection sort with the rule written out, checked every small test.
- Tests where more solved comes with more penalty catch a missing flip of solved.
- Tests where penalty order is the reverse of name order catch a flip of penalty.
- Tests where every team ties on solved and penalty, with names in reverse order, catch a missing name level, and names that are prefixes of each other check dictionary order.

Common mistakes:

- Sorting by (solved, penalty, name) without flipping solved.
- Flipping penalty as well as solved.
- Leaving the name out and hoping the input order settles ties.
- Returning `o.solved - solved` style subtractions in `compareTo`; here the values are small, but the habit breaks other problems.
- Using `<=` in a C++ compare function.

Related problems in this chapter: `sort-pairs-by-second` (a pair sorted by its second field first) and `best-pair-score` (pairs and choosing the best one by a rule).

Interview follow-ups:

- **What if 2 teams may have the same name and you must keep input order for full ties?** Add the input index as a 4th key: (−solved, penalty, name, index). Then the rule never says "equal", and you do not depend on the sort being stable.
- **What if you need the rank number, with equal teams sharing a rank?** After sorting, walk the board. A team gets a new rank only when its (solved, penalty) differs from the team above it.
- **What if teams change their score live and the board must update after each change?** Sorting again each time is O(n log n) per change. An ordered set (`std::set` of keys, or `TreeSet` in Java) lets you remove the old key and insert the new one in O(log n).
- **What if the board shows only the top 10 teams?** Sorting all `n` teams is more than needed. `partial_sort` in C++ puts the best 10 in order at the front in about O(n log 10) time, and the rest stay unsorted.
- **What if names can have capitals?** Compare lowercase copies of the names, so `anu` and `Anu` sort together.

**Revision card:** key (−solved, penalty, name) in a `tuple` (C++) or a `record` with a 3-step `compareTo` (Java), library sort, O(n log n); flip only solved, and never leave out the name.

**Write the rule as a key whose every level goes "small first", and let the library sort do the rest.**
