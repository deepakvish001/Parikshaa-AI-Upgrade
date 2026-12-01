## Problem

**Given the `n` words printed in a newspaper and the `m` words of a headline, decide whether the headline can be cut out of the newspaper, using each printed word at most once. If it cannot, print the first headline word, in headline order, that has no copy left when its turn comes.**

```
Input:
6
school me kal mela hai mela
4
kal mela mela mela

Output:
NO mela
```

The newspaper prints `mela` 2 times, and `kal` once. The students cut `kal`, then `mela`, then `mela` again. That uses both copies of `mela`. When the 4th headline word, a 3rd `mela`, comes, there is nothing left to cut, so the answer is `NO mela`.

## Understand The Problem

Let's not jump to code. The story hides 3 rules, and each one changes the program, so let's say them plainly.

**Rule 1: each printed word is cut out once.** A word printed 2 times gives 2 cuttings, no more. So the question is not "does the newspaper contain this word?" but "does it contain this word **often enough**?"

**Rule 2: words match exactly.** `mela` and `melaa` are different. `news` and `newspaper` are different. There is no partial matching and no cutting a word into pieces. All words are lowercase, so we do not have to think about capital letters.

**Rule 3: the headline is pasted in order, and we report the first failure in that order.** The students take the headline words one by one. For each word they cut a fresh copy. The first time a word has no copy left, they stop, and that word is the answer. This matters when several words are short. In the third sample, `pani` and `bijli` both run out, but `pani` runs out at the 3rd word and `bijli` only at the 4th, so the answer is `pani`.

What about words in the newspaper that the headline never uses? They are simply left over. Nothing is wrong with extra words.

The shape of the solution, before we know it:

```
count the copies of every newspaper word
for each headline word, in order:
    no copy left?  -> print NO and the word, stop
    otherwise      -> use 1 copy
print YES
```

> **Note:** When a problem asks for "the first" failure, read carefully: first in **which** order? Here it is headline order, the order in which the words are used up. Not alphabetical order, not the order of the newspaper, and not "the word that is short overall". Writing the order down in 1 sentence before coding saves a wrong answer.

### Questions about the input

- How many words? **Up to 10^5 in the newspaper and up to 10^5 in the headline.**
- How long is a word? **1 to 10 lowercase letters.** Words are short, so comparing or hashing 1 word is cheap.
- Can a word repeat? **Yes, in both lists.** That is the whole point of the counts.
- Can a headline word be missing from the newspaper completely? **Yes.** Then it has 0 copies from the start, and it fails the moment its turn comes.

### Questions about the output

- What do we print on success? **Just `YES`.**
- What do we print on failure? **`NO`, a space, and the word.** Only 1 word: the first one that fails.
- Can several outputs be right? **No.** The headline order fixes the first failure.

Short questions, but each one shapes the code: we need counts, not a yes/no set; we need exact string keys; and we need to walk the headline in its own order.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** newspaper `school me kal mela hai mela`, headline `kal mela mela mela` → `NO mela`.

**Why this example?** Every headline word does appear in the newspaper. A solution that only checks "is this word in the newspaper?" prints `YES`. The truth is that `mela` is needed 3 times and printed 2 times.

**Example 2:** newspaper `aaj ka taaza samachar aaj ka mausam`, headline `aaj ka mausam` → `YES`.

**Why this example?** The newspaper has more than the headline needs: `aaj` and `ka` are printed twice, `taaza` and `samachar` are not used at all. Left-over words are fine. A correct solution must not complain about them.

**Example 3:** newspaper `pani bijli`, headline `bijli pani pani bijli` → `NO pani`.

**Why this example?** 2 words run out. `bijli` is the first word of the headline and is needed twice, so a solution that looks for "the first headline word whose total need is too high" picks `bijli`. `bijli` is also first in alphabetical order. But in pasting order, the 3rd word, `pani`, is the first one that finds no copy. The order rule decides.

Let's start from index 0 on Example 3 and paste the headline by hand. The newspaper gives `bijli: 1, pani: 1`.

- Word 1, `bijli`: 1 copy left. Cut it. Now `bijli: 0, pani: 1`.
- Word 2, `pani`: 1 copy left. Cut it. Now `bijli: 0, pani: 0`.
- Word 3, `pani`: 0 copies left. Stop. The answer is `NO pani`.

We never even look at word 4. That is the brute force in words: for every headline word, find a copy and remove it.

Observations:

- **We need the number of copies of each word, not just whether it appears.** "Is it there?" is not enough when words repeat.
- **Cutting a word changes the count for later words.** The check for word 3 depends on what words 1 and 2 used up. So we must process the headline in order and update as we go.
- **The order of the newspaper does not matter.** Only how many copies of each word it has.
- **Each headline word needs 1 lookup and 1 change.** If counts are in a hash map, both are O(1) on average.

### Brute force

The literal way keeps the newspaper as a list of words and, for every headline word, searches the list and removes 1 copy:

```
paper = list of newspaper words
for each headline word w, in order:
    if w is in paper:
        remove 1 copy of w from paper
    else:
        print "NO", w and stop
print "YES"
```

This is clearly correct: it does exactly what the students do with scissors. How slow is it? Searching a list of up to `n` words takes up to `n` steps, and removing from the middle of a list also shifts up to `n` words. With `m` headline words, that is about `n · m` steps. For `n = m = 10^5` that is **10^10 steps**, far beyond 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** Whenever a brute force does "search a list, then remove from it" inside a loop, a counting map usually replaces both steps: the search becomes a lookup and the removal becomes `count - 1`.

### Optimal

We replace the list by a **frequency map**: word → number of copies still available.

```
have = empty map
for each newspaper word w:
    have[w] = have[w] + 1
for each headline word w, in order:
    left = have[w]  (0 if w is not a key)
    if left == 0:
        print "NO", w and stop
    have[w] = left - 1
print "YES"
```

Let's walk Example 1 with it. The newspaper `school me kal mela hai mela` gives:

```
have = {school: 1, me: 1, kal: 1, mela: 2, hai: 1}
```

- `kal`: `left = 1`. Cut it, `have[kal] = 0`.
- `mela`: `left = 2`. Cut it, `have[mela] = 1`.
- `mela`: `left = 1`. Cut it, `have[mela] = 0`.
- `mela`: `left = 0`. This is the first word with no copy left: print `NO mela` and stop.

The same answer as by hand, with 6 map updates for the newspaper and 4 lookups for the headline.

Now Example 3, the one with the order trap. The newspaper `pani bijli` gives `have = {pani: 1, bijli: 1}`.

- `bijli`: `left = 1`. Cut it, `have[bijli] = 0`.
- `pani`: `left = 1`. Cut it, `have[pani] = 0`.
- `pani`: `left = 0`. Print `NO pani` and stop.

The map never had to know that `bijli` is needed twice in total. It only answered 1 question at each step: "is a copy left right now?" That is exactly the question the students ask at the wall, with the scissors in their hand, and that is why the answer comes out in pasting order without any extra work.

Example 2 shows the other side. The map is `{aaj: 2, ka: 2, taaza: 1, samachar: 1, mausam: 1}`. The headline `aaj ka mausam` lowers `aaj`, `ka` and `mausam` by 1 each, and none of them is 0 when its turn comes, so the loop ends and we print `YES`. The map still holds `aaj: 1, ka: 1, taaza: 1, samachar: 1` at the end, the left-over words, and nobody needs to look at them.

**Why is it correct?** At every moment, `have[w]` is exactly the number of printed copies of `w` minus the number of copies already cut for earlier headline words. That is true at the start (nothing is cut yet) and stays true after each step, because each cut lowers the count of that word by exactly 1. So when headline word `j` comes, `have[w] == 0` means precisely "no copy of `w` is left at its turn". Since we walk the headline in order and stop at the first such word, we print the first failure in headline order. If no word fails, every word got its own copy, so the headline can be made.

Now the tempting wrong turns.

The first is the **set**. "Can every headline word be found in the newspaper?" sounds like a set question: put the newspaper words in a set, and check each headline word. On Example 1 every word is found, so the program prints `YES`. **But this gives the wrong answer!** The set forgets how many times `mela` was printed. The lesson: when items can be used up, store **counts**, not presence.

The second wrong turn is to count everything first and then pick a "short" word by some other order. You count the newspaper, count the headline, and look for a word whose headline count is bigger than its newspaper count. That correctly decides YES or NO. But which short word do you print? If you loop over a `TreeMap`, you get the alphabetically first short word: `bijli` in Example 3. If you loop over the headline and print the first word whose **total** need is too high, you also get `bijli`, because `bijli` is the first word of the headline. Both are wrong: `bijli` runs out only at the 4th word, and `pani` runs out at the 3rd. The total counts tell you **whether** a word fails, but not **when**. Only walking the headline and cutting as you go tells you when.

A third, smaller trap is looking up a missing word. In C++, `have[w]` on a word that is not a key quietly inserts it with count 0. That gives the right answer here (0 copies means "missing"), but it adds keys to the map. Using `find` avoids that. In Java, `have.get(w)` on a missing key returns `null`, and unboxing `null` into an `int` throws a `NullPointerException`; use `getOrDefault(w, 0)`.

**C++: `unordered_map<string, int>` and `find`.**

```cpp
unordered_map<string, int> have;
have.reserve(2 * n);
for (int i = 0; i < n; i++) {
    string w;
    cin >> w;
    have[w]++;
}
int m;
cin >> m;
for (int j = 0; j < m; j++) {
    string w;
    cin >> w;
    auto it = have.find(w);
    if (it == have.end() || it->second == 0) {
        cout << "NO " << w << "\n";
        return 0;
    }
    it->second--;
}
cout << "YES\n";
```

We stop reading as soon as the first word fails. The rest of the input is simply not read, which is fine: the program ends there.

**Java: `HashMap<String, Integer>` with `merge` and `getOrDefault`.**

```java
HashMap<String, Integer> have = new HashMap<>();
for (int i = 0; i < n; i++) have.merge(in.next(), 1, Integer::sum);
int m = in.nextInt();
for (int j = 0; j < m; j++) {
    String w = in.next();
    int left = have.getOrDefault(w, 0);
    if (left == 0) {
        System.out.println("NO " + w);
        return;
    }
    have.put(w, left - 1);
}
System.out.println("YES");
```

Java `String` has a good `hashCode` and `equals`, so 2 different `String` objects with the same letters are the same key. That is exactly the exact matching we need.

## Writing The Solution

If the counting idea is clear, this part is short. Sanity checks first:

- Does the map count copies, so that a word printed twice gives 2?
- Is the headline walked in its own order, with the count lowered after each cut?
- Is a word that is not in the newspaper at all treated as 0 copies, without a crash?
- Does the program stop at the first failure and print exactly `NO word`?
- Does it print `YES` only after the whole headline is pasted?

[[code-tabs]]

The Python, C++, Java and JavaScript programs use a hash map from word to copies left. The C program has no hash map, so it sorts the newspaper words once; equal words then sit next to each other, a binary search finds a word's block, and a small array remembers how many copies of that block were cut. That is O((n + m) log n), still far below the brute force. Java reads words with the `In` reader's `next()`, which is much faster than `Scanner` for 2 · 10^5 words.

## Testing / Reflection

Let's run the code on Example 1 and watch the counts go up for the newspaper and down for the headline.

[[visual:cuttings-dry-run]]

The newspaper fills the map, with `mela` reaching 2. The headline then cuts `kal` and both copies of `mela`, and the 3rd `mela` finds 0, so `NO mela` is printed.

**Time complexity:** O(n + m) on average. Each newspaper word is 1 map update and each headline word is at most 1 lookup and 1 update, each O(1) on average (hashing a word of at most 10 letters is a constant amount of work). For `n = m = 10^5` that is 2 · 10^5 map operations, against 10^10 steps for the brute force.

**Space complexity:** O(n) for the map, at most 1 key per distinct newspaper word.

Interesting observations:

- **"Can B be built from A?" is a counting question.** Count A, then let B consume the counts.
- **When the order of consumption matters, walk it.** Total counts decide yes or no; only the walk finds the first failure.
- **A missing key is just a count of 0.** Treat it that way, safely, in every language.
- **Early exit is free.** Once a word fails, nothing after it changes the answer.

How we tested it:

- The brute force, cutting words out of a list, checked every small test.
- Tests where every headline word appears but some appear too rarely catch the set mistake.
- Tests where the word that runs out first in pasting order is neither the alphabetically first short word nor the first word with too high total need catch both "count first" mistakes.
- Tests where the missing word is not in the newspaper at all, or differs by 1 letter, check exact matching.
- Tests where every copy is used exactly, and tests where the newspaper has many extra words, check the YES side.
- Tests with `n = m = 10^5` check the speed.

Common mistakes:

- Using a set instead of counts.
- Reporting the alphabetically first short word.
- Reporting the first word whose total need is too high.
- Crashing on a headline word that is not in the newspaper (Java `null`).
- Printing `NO` without the word, or `YES` with extra text.
- Treating `mela` and `melaa` as the same word, or matching part of a word.

Related problems in this chapter: `shared-stickers-count` (2 lists matched by equal values, each item used once, counted with the smaller of 2 counts), `same-route-groups` (words of a list turned into a key) and `shortest-span-max-frequency` (a frequency map with extra facts per key).

Interview follow-ups:

- **What if letters, not words, are cut out?** The same idea with 26 counters: a plain array of size 26 beats a map, because the keys are small and known.
- **What if you must print every missing word, with how many copies are missing?** Count both lists and print `need - have` for each word where it is positive, in headline order of first appearance.
- **What if the newspaper is huge and arrives as a stream, but the headline is short?** Count the headline instead, and while reading the newspaper, lower the headline's needs; stop as soon as every need is 0.
- **What if capital letters should not matter?** Lowercase every word before counting. The key is then the normalised form, as in the grouping problems of this chapter.

**Revision card:** count the newspaper in a hash map; walk the headline in order; `have[w] == 0` → `NO w` and stop; else `have[w] - 1`; end → `YES`; O(n + m); traps: a set, alphabetical or "total need" order, missing keys.

**When a list must be built out of another, count the source once and let the target consume the counts in its own order: the first count that hits 0 is the answer.**
