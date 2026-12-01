## Problem

**Print the players club by club, the clubs in order of first appearance on the sheet; inside a club, the higher rating first; equal ratings keep the sheet order.**

```
Input:
6
anu kings 2100
bala rooks 2300
chitra kings 2400
dev rooks 2300
esha pawns 1800
farid kings 2100

Output:
chitra
anu
farid
bala
dev
esha
```

The club kings is on line 1, rooks on line 2 and pawns on line 5, so the line-up shows kings, then rooks, then pawns. Inside kings, chitra has 2400 and goes first. anu and farid both have 2100, and anu signed up earlier, so anu goes before farid. bala and dev tie at 2300 and keep their sheet order.

## Understand The Problem

Let's not jump to code. The output is a sorted list, so the job is to find the **rule** that orders 2 players, and then a sort that follows it.

Break the statement into parts:

- **A player is 4 things:** a name, a club, a rating and a place on the sheet. The place is not written in the input, but it matters: it settles ties.
- **The first level is the club, but not by its name.** Clubs go in the order they first appear. A club called `alpha` can come after a club called `zeta`.
- **The second level is the rating, high first.**
- **The third level is the place on the sheet, early first.** It only matters for 2 players of the same club with the same rating.

The shape of the solution, before we know it:

```
read n players -> give each player a club number -> sort by (club number, -rating, place) -> print names
```

> **Note:** "Keep the order of the input for ties" is the definition of a **stable** sort. When a statement says it, think of stable sorting at once.

### Questions about the input

- How many players? **From 1 to 4 · 10^4.**
- What do names and clubs look like? **1 to 8 lowercase letters.** A club name can even be the same word as a player name. They are different things.
- Are names unique? **Yes.** So the output tells us exactly which player went where.
- How big is a rating? **From 0 to 3000.** Small numbers: negating them is safe.

### Questions about the output

- How many lines? **`n`**, 1 name per line.
- Is the order unique? **Yes.** 2 players always differ in their place on the sheet, so the 3 levels decide every pair.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's build a few line-ups by hand.

**Example 1:** the sample above → `chitra anu farid bala dev esha`.

**Why this example?** It uses every level. 3 clubs appear in the order kings, rooks, pawns. Inside kings the rating decides between chitra and the others. anu and farid tie on rating, so their sheet order decides. The clubs are mixed on the sheet, so we must gather each club's players from different lines.

**Example 2:** `zoya zeta 1500`, `amit alpha 2900`, `yash zeta 1600`, `bina alpha 2900` → `yash zoya amit bina`.

**Why this example?** zeta is on the sheet first, so zeta comes first, even though `alpha < zeta` in the alphabet. A solution that sorts clubs by name prints `amit bina yash zoya`. Inside zeta the rating decides: 1600 before 1500.

**Example 3:** 5 players, all in `owls`, all rated 1900, signed up as `pia om lata kiran jai` → `pia om lata kiran jai`.

**Why this example?** Nothing separates these players except their place on the sheet. The answer is the input order. It is not the name order, which would be `jai kiran lata om pia`.

What did we do by hand? First we wrote the clubs in the order we met them. Then, for each club, we took its players, from the highest rating down, and for a tie we took the one who was higher on the sheet.

Observations:

- A club's position in the line-up is the **sheet position of its first player**. kings starts at line 1, rooks at line 2, pawns at line 5. If we give every player the number "where did my club first appear?", then sorting by that number puts the clubs in the right order.
- After that number, the rule is: rating high first, then sheet position.
- The last level is exactly the input order. A stable sort keeps it for free.

### Brute force

The plain way follows the hand method.

```
clubs = clubs in order of first appearance (scan the sheet, add a club when it is new)
for each club c:
    left = players of c, in sheet order
    while left is not empty:
        take the highest rating in left (the first one on a tie)
        print its name and remove it
```

This is clearly correct. Scanning the sheet gives the clubs in the right order. Taking the first maximum gives the earliest player among equal ratings.

But it is slow. The check "is this club new?" walks a list of clubs for each player, and picking the maximum again and again is a selection sort. With 4 · 10^4 players in 1 club, that is about 8 · 10^8 steps. Too slow, but perfect for checking small tests.

### Optimal

We want 1 sort with 1 comparator. The hard part is the first level: for each player, the sheet position where the club first appears. Call it `first[i]`.

**Finding `first[i]` with a sort.** The next chapter gives us maps, which make this a 1-line lookup. With only sorting we can still do it. Sort the positions 0 to n − 1 by **(club, position)**. Now each club's players sit together in 1 run, and inside the run they are in sheet order. So the first position in each run is that club's first appearance. Walk the sorted list once: when the club changes, remember the new start; give that start to every player in the run.

For Example 1 the positions are 0 to 5. Sorted by (club, position) they become 0, 2, 5 (kings), 4 (pawns), 1, 3 (rooks). The runs start at 0, 4 and 1. So `first` is 0 for anu, chitra and farid, 1 for bala and dev, and 4 for esha.

**The main sort.** Now every player has the key **(first[i], −rating[i])**, and we sort the positions by it. 2 players with the same club and the same rating have the same key. The sort must keep them in sheet order, so we use a **stable** sort.

**C++: `stable_sort` with a lambda.**

```cpp
stable_sort(order.begin(), order.end(), [&](int a, int b) {
    if (first[a] != first[b]) return first[a] < first[b];   // earlier club first
    return rating[a] > rating[b];                           // higher rating first
});
```

`std::sort` and `std::stable_sort` take the same comparator. The difference is a promise. `stable_sort` promises that 2 items the comparator calls equal keep their order. `sort` makes no such promise. It is usually a little faster, because it may swap equal items around freely.

Why is this comparator correct? For 2 players of different clubs, the one whose club appeared earlier goes first. For the same club, the higher rating goes first. For the same club and rating, it returns `false` both ways, which means "equal", and `stable_sort` then keeps the sheet order. That is exactly the 3 levels of the rule. It is also strict: `comp(a, a)` is false, as `sort` needs. `rating[a] > rating[b]` with `>` puts the higher rating first. No subtraction is needed.

**Java: `Arrays.sort` on an `Integer[]`.**

```java
Arrays.sort(order, (a, b) -> {
    if (first[a] != first[b]) return Integer.compare(first[a], first[b]);
    return Integer.compare(rating[b], rating[a]);   // sides swapped: high first
});
```

In Java, `Arrays.sort` on an array of **objects** is stable. The Java documentation promises it, and the algorithm behind it is a merge-based sort. So equal players keep the sheet order. `Arrays.sort` on a **primitive** array, like `int[]`, uses a quicksort and is not stable. For plain numbers it does not matter, because 2 equal `int` values cannot be told apart. But it is why we sort an `Integer[]` of positions, which is also the only kind of array that takes a comparator.

Why is this comparator correct? It returns a negative number when `a` comes first, a positive number when `b` comes first, and 0 for the same club and rating. The stable sort turns that 0 into "keep the sheet order". `Integer.compare(rating[b], rating[a])` has its 2 sides swapped, which puts the higher rating first.

**Python.** `sorted` is stable, and a tuple key compares field by field. So the key `(first[i], -rating[i])` is the whole rule. JavaScript's `sort` has been stable since ES2019, but the reference still adds the position as a last level, to be safe on any engine.

**The other way: put the position in the key.** You can drop the need for stability by adding the position as a 3rd level: `(first[i], −rating[i], i)`. Now no 2 keys are equal, and even `std::sort` or C's `qsort`, which are not stable, give the right answer. The C reference does this. Both ways are correct. Using `stable_sort` says "ties keep input order" in 1 word. Adding `i` says it in the key. In an interview, either is fine if you can explain it.

Let's check the rule on Example 2. Positions 0 to 3: zoya (zeta), amit (alpha), yash (zeta), bina (alpha). Sorted by (club, position): 1, 3 (alpha), 0, 2 (zeta). So `first` is 1 for amit and bina, 0 for zoya and yash. Keys: zoya (0, −1500), amit (1, −2900), yash (0, −1600), bina (1, −2900). Stable sort: yash (0, −1600), zoya (0, −1500), then amit and bina, equal, in sheet order. The line-up is yash, zoya, amit, bina. Correct.

Now the tempting wrong turns. The first one is to sort by the club **name**: key (club, −rating). It groups the players by club, and inside each club it is right. **But this gives the wrong answer!** In Example 2 it prints amit, bina, yash, zoya, because `alpha` comes before `zeta` in the alphabet. The statement asked for the order of first appearance, and the alphabet is a different order.

The second wrong turn is quieter: the key (first[i], −rating[i]) is right, but the C++ code calls `std::sort` instead of `std::stable_sort`. On a small test with 5 players it may even pass, because for very short ranges `std::sort` uses insertion sort, which happens not to swap equal items. On bigger inputs it uses quicksort-style partitioning, and equal players get shuffled. In our tests with many players of the same club and rating, the wrong solution prints them out of sheet order. The bug only shows up on big inputs, which is what makes it dangerous.

> **Note:** `std::sort` is not stable, `std::stable_sort` is. Java's `Arrays.sort` on objects and Python's `sorted` are stable. If the statement defines ties by input order, either use a stable sort or put the position in the key.

The third wrong turn is to think stability alone is enough, with key `−rating` only, hoping clubs stay together. They do not. Players of different clubs with the same rating end up next to each other, and the clubs are torn apart. Stability only keeps the order of items the comparator calls equal. Every other level must be in the comparator.

**Why is the whole method correct?** Let's check the 2 steps one by one. Step 1: after sort 1, all players of a club form 1 run, because the club is the first level. Inside the run they are in sheet order, because the position is the second level. So the first item of the run is the smallest position of that club, which is its first appearance. Step 2: 2 clubs never share a `first` value, because 2 clubs cannot first appear on the same line. So sorting by `first` keeps each club together and puts the clubs in order of first appearance. Inside 1 club, `first` is equal, so the rating decides, high first. When the rating is equal too, the stable sort keeps the sheet order. Each of the 3 levels of the statement is handled, and in the right priority.

**How much does stability cost?** `std::stable_sort` uses a merge sort. It needs a buffer of up to n extra items. With the buffer it runs in O(n log n). If memory is very tight and no buffer can be found, it falls back to a slower O(n log² n) method. For 4 · 10^4 integers the buffer is about 160 KB, nothing to worry about.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does sort 1 order by (club, position), so the first item in each run is the club's first appearance?
- Does the walk set `start` only when the club changes?
- Does sort 2 compare `first` with `<` and the rating with `>` (C++) or with swapped sides (Java)?
- Is sort 2 stable: `stable_sort` in C++, `Arrays.sort` on an `Integer[]` in Java?
- Do we print names, not positions or clubs?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code match: read the 3 arrays, sort 1 with a lambda on (club, position), the walk that fills `first`, sort 2, print. Sort 1 compares strings: `team[a] < team[b]` in C++ and `team[a].compareTo(team[b])` in Java. Both compare letter by letter. Since sort 1 has the position as its last level, it does not need to be stable, so plain `sort` is fine there. In C, `qsort` is not stable, so the C reference puts the position into both compare functions.

> **Note:** In Java, compare strings with `equals` or `compareTo`, never with `==`. `==` checks whether 2 references point to the same object, not whether the letters match.

## Testing / Reflection

Let's run the code on 4 players: `ravi lions 2000`, `sara tigers 2200`, `meena lions 2500` and `kunal lions 2000`. We watch `first` being filled, the stable sort, and the line-up.

[[visual:lineup-dry-run]]

Sort 1 gives the positions 0, 2, 3 (lions) and 1 (tigers). So `first` is 0 for ravi, meena and kunal, and 1 for sara. Sort 2 puts meena (2500) first. ravi and kunal both have (0, −2000), and the stable sort keeps ravi first, because he is higher on the sheet. sara's club appeared second, so she is last. The line-up is meena, ravi, kunal, sara.

**Time complexity:** O(n log n) for each of the 2 sorts, and O(n) for the walk. For n = 4 · 10^4 that is about 6 · 10^5 comparisons per sort. Sort 1 compares strings of at most 8 letters, so each comparison is O(1). `stable_sort` uses extra memory to stay O(n log n).

**Space complexity:** O(n) for the arrays, the 2 position lists and the output.

Interesting observations:

- **A club's place is a number you compute.** Turning "order of first appearance" into `first[i]` makes it a plain sort key.
- **Sorting can group.** Sort 1 brings equal clubs together in 1 run, which is how we found each run's first position without a map.
- **Stability is a promise about ties.** It replaces the last level of the key. Know which sorts give it.

How we tested it:

- The brute force, the hand method written out, checked every small test.
- Tests where the clubs first appear in reverse alphabetical order catch alphabetical club order.
- Tests with 4 clubs and only 3 different ratings make long runs of equal players, which catch `std::sort`.
- 1 club for everybody, a club for each player, and 1 club with 1 rating test the extremes of grouping.

Common mistakes:

- Sorting clubs by name.
- Using `std::sort` where ties must keep the input order.
- Sorting by rating only and hoping the clubs stay together.
- In Java, sorting an `int[]` and trying to pass a comparator: it needs an `Integer[]`.
- Comparing Java strings with `==`.

Related problems in this chapter: `stable-roll-call` (stable sort as the whole idea) and `word-frequency-rank` (sorting to bring equal items together, then sorting again).

Interview follow-ups:

- **What if you may use a map?** Store each club's first position in a `map` or `unordered_map` (C++) or `HashMap` (Java) while reading. Then only sort 2 remains.
- **What if the clubs should be ordered by their best player's rating?** Compute each club's best rating in the walk after sort 1, and use it, high first, as the first level instead of `first[i]`.
- **What if new players keep signing up and the line-up must be printed after each one?** Keep each club's list in an ordered structure keyed by (−rating, position), so each new player goes in with O(log n) work.
- **What if `n` is 10^7?** Sort 1 on strings gets expensive. Give each club a small integer id first, with a map or by hashing, then sort integers.

**Revision card:** sort 1 by (club, position) gives `first[i]`; sort 2 by (first[i], −rating) with `stable_sort` or Java's object `Arrays.sort`; or add the position as a 3rd level and use any sort; O(n log n).

**When ties must keep the input order, say so in the code: use a stable sort, or put the position in the key.**
