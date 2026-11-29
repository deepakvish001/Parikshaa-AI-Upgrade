## Problem

**A shop has a stock of letter stickers, given as one line of letters. For each poster text (letters and spaces), we print `YES` if the full stock has enough stickers of every letter, else `NO` and the total number of extra stickers needed. Spaces need no sticker, and every poster is checked against the full stock.**

```text
Input                    Output
aabdeeiilllnorsstw       YES
3                        NO 1
diwali sale              NO 3
sweet lassi
bubble tea
```

`diwali sale` fits in the stock. `sweet lassi` needs three `s` and the stock has two: one extra. `bubble tea` needs three `b` (the stock has one) and one `u` (the stock has none): `2 + 1 = 3` extra stickers.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. "How many of each letter" is one of the loudest clues in the whole module.

Let's break the statement into its **key parts**:

- The **stock** is one line of lowercase letters. Each letter is **one sticker**. The order of the stickers does not matter at all; only how many of each letter there are.
- Then `t` **posters**. Each poster is a line of lowercase words with single spaces.
- A **space needs no sticker**. Only letters are counted.
- For each poster the stock is **full again**. Posters do not take stickers away from each other.
- The answer for a poster is `YES`, or `NO` followed by the **total extra stickers**: for each letter, how many more the poster needs than the stock has, added over all letters.

Two words in that list do most of the work: "how many" and "each letter". Both point to the same tool.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read the stock line and count its letters once: have[26]
    // read t, then eat the rest of that line
    // for each poster line:
    //     count its letters, skipping spaces: need[26]
    //     extra = sum of (need[i] - have[i]) over the letters where need[i] > have[i]
    //     print YES if extra is 0, else NO extra
    return 0;
}
```

### Questions about the input

- What characters can the stock have? **Only lowercase letters**, no spaces.
- What can a poster have? **Lowercase letters and single spaces**, and it starts and ends with a letter.
- How long is the stock? **Up to 2·10^5 letters.**
- How many posters, and how long? Up to `10^4` posters, each up to `2·10^5` characters, and **at most 5·10^5 characters in all**.
- Are lines read whole? **Yes**. A poster has spaces, so it must be read with `getline` / `nextLine`.

### Questions about the numbers

- How big can the answer be? At most the length of one poster, `2·10^5`. It fits in an `int`; we use `long long` / `long` anyway, out of habit.
- How many letters do we touch in total? The stock once, `2·10^5`, and every poster once, `5·10^5`. That is the work a good solution should do: about `7·10^5` steps.

### Questions about the output

- One line per poster: `YES`, or `NO`, one space and a number.
- Can the answer be `NO 0`? **No**. If nothing is missing the answer is `YES`.

### Which tool from the module?

The method table of this chapter has three big rows: **count**, **two pointers** and **build**. Let's test each one against this problem before we write anything.

- **Two pointers** help when the **order** of the characters matters: a palindrome compares the first with the last, then the second with the second last. Here the order of the stickers is meaningless. A stock `abc` and a stock `cab` are the same stock. So two pointers have nothing to hold on to.
- **Building** a string helps when the answer **is** a long string that we put together piece by piece. Here the answer for a poster is one short line, `YES` or `NO` and a number. Building matters only at the end, to print `10^4` lines quickly.
- **Counting** helps when the question is "how many of each". That is exactly the question: how many `b` does the poster need, how many `b` does the stock have.

So the tool is the 26-box count, and the only design question left is **how often** we count each string.

## Coming Up With The Solution

Let's look at a few examples first.

```text
stock: mela      poster: mela    ->  YES
stock: mela      poster: me la   ->  YES
```

**Why this example?** The same letters, once with a space inside. The space must not count as a sticker. If it did, `me la` would print `NO 1`.

```text
stock: mela      posters: mela, mela, aam   ->  YES, YES, NO 1
```

**Why this example?** The same poster twice. If we take stickers out of the stock for the first poster and forget to put them back, the second `mela` finds an empty stock and prints `NO 4`. And `aam` needs two `a` but the stock has one: one extra.

```text
stock: aabdeeiilllnorsstw    poster: bubble tea   ->  NO 3
```

**Why this example?** Two letters are short: `b` by 2 and `u` by 1. The answer counts **stickers**, so it is 3, not 2. A program that counts short **letters** prints `NO 2`.

Some observations:

- The stock is a **bag of letters**. Its order never matters. A bag of lowercase letters is exactly a **26-box count array**: `have[c − 'a']`.
- A poster is a bag too, after we drop the spaces: `need[c − 'a']`.
- Comparing two bags is comparing 26 pairs of numbers. For letter `i`, the extra stickers are `need[i] − have[i]` when that is positive, and 0 otherwise.
- The stock never changes. So we can count it **once**, at the start, and reuse `have` for every poster.

### Brute force

The most direct idea: for each poster, for each of the 26 letters, count that letter in the stock and in the poster.

```python
for c in "abcdefghijklmnopqrstuvwxyz":
    need = poster.count(c)
    have = stock.count(c)
    if need > have:
        extra += need - have
```

This is correct. But look at the cost: for every poster it walks the stock 26 times and the poster 26 times. With `10^4` posters and a stock of `2·10^5` letters, the stock alone is walked `26 · 10^4 · 2·10^5 ≈ 5·10^10` times. Even with a fast built-in `count`, that is far too much.

An even slower version is what many people write first: for **every letter of the poster**, walk the stock to see how many of that letter it has. That is `5·10^5` poster letters times `2·10^5` stock letters, about `10^11` steps. In Python that takes hours, not seconds.

### Optimal

Two ideas make it fast.

**Idea 1: count instead of search.** One walk over a string fills 26 boxes. After that, "how many `s` are there?" is one array read, `cnt['s' − 'a']`, instead of a walk.

**Idea 2: the stock does not change, so count it once.** `have` is filled once before the posters. Each poster only needs its own `need` boxes, made fresh (all zero) for that poster.

The plan:

1. Read the stock line. `have[26]` = its letter counts.
2. Read `t`, and eat the rest of that line.
3. For each poster: read the whole line; `need[26]` = its letter counts, **skipping spaces**.
4. `extra = 0`; for `i` from 0 to 25: if `need[i] > have[i]`, `extra += need[i] − have[i]`.
5. Print `YES` if `extra` is 0, else `NO extra`.

A helper function `countLetters(s)` does steps 1 and 3, so the counting code is written only once, and the "skip spaces" rule lives in one place.

Let's run it by hand on the first sample, starting with the stock:

- Stock `aabdeeiilllnorsstw`: `have[a] = 2`, `have[b] = 1`, `have[d] = 1`, `have[e] = 2`, `have[i] = 2`, `have[l] = 3`, `have[n] = 1`, `have[o] = 1`, `have[r] = 1`, `have[s] = 2`, `have[t] = 1`, `have[w] = 1`. Every other box is 0.
- Poster 0, `diwali sale`: `need[a] = 2`, `need[d] = 1`, `need[e] = 1`, `need[i] = 2`, `need[l] = 2`, `need[s] = 1`, `need[w] = 1`. Every need is at most the matching have, so `extra = 0`. Print `YES`.
- Poster 1, `sweet lassi`: `need[s] = 3`, but `have[s] = 2`. `extra = 1`. Every other letter fits (`e` needs 2, the stock has 2). Print `NO 1`.
- Poster 2, `bubble tea`: `need[b] = 3` against `have[b] = 1`, so `extra = 2`. `need[u] = 1` against `have[u] = 0`, so `extra = 3`. The others fit. Print `NO 3`.

The second sample is a good check of the "fresh stock" rule. The stock `mela` gives `have[m] = have[e] = have[l] = have[a] = 1`. The first `mela` needs one of each: `YES`. The second `mela` is counted into **new** `need` boxes and compared with the **same** `have`, which nobody changed: `YES` again. `me la` gives the same `need` boxes, because the space is skipped: `YES`. Finally `aam` needs `need[a] = 2` and `need[m] = 1`; only `a` is short, by one, so the line is `NO 1`. Notice that we never had to "give the stickers back": we simply never took them.

> **Note:** The `need` boxes must start at zero for **every** poster. In C++, declare `int need[26]` inside the loop and fill it with zeros (or count into a fresh array); in Java, `new int[26]` each time. The `have` boxes, on the other hand, must **not** be touched by a poster.

A wrong turn worth seeing: a natural first program walks the poster letter by letter, and for each letter "checks the stock" by walking the stock to count that letter. It gives the right answers on the samples, and on any small test. Then a test arrives with a stock of `2·10^5` letters and posters of `5·10^5` letters in all, and the program runs for hours. Nothing in the logic is wrong; the program simply asks the same question about the stock again and again, and the answer never changes. **Lesson: if a value does not change inside a loop, work it out once, before the loop. Counting the stock once turns `10^11` steps into `7·10^5`.**

A second wrong turn: to "save memory", some people subtract the poster's letters from `have` directly. The first poster is fine, but the next one sees a stock that the first poster already used. The statement said each poster is checked against the **full** stock. **Lesson: when the statement says "fresh for each case", make sure your loop does not change anything shared.**

## Writing The Solution

One more thing decides the speed on big input: **how we read the lines**. The stock alone can be `2·10^5` characters and the posters `5·10^5` more. In C++, `getline` is fast once `ios::sync_with_stdio(false)` is set. In Java, `BufferedReader.readLine`, which our `In` class wraps as `nextLine()`, is fast; `Scanner` is many times slower. In Python, `sys.stdin.read()` once and then `split("\n")` reads everything in one go. On the output side, collect all the lines in one string or `StringBuilder` and print once, with `'\n'` and never `endl`.

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the stock counted **once**, before the poster loop? Yes.
- Are spaces skipped before computing `c − 'a'`? Yes. A space would give index `−65`.
- Are the `need` boxes fresh for every poster, and is `have` never changed? Yes.
- Do we add `need[i] − have[i]`, the number of stickers, not just 1 per short letter? Yes.
- After `cin >> t`, do we eat the rest of the line before the first `getline`? Yes.
- Is the output built in one string or `StringBuilder` and printed once? Yes, there can be `10^4` lines.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the stock counted once, each letter that is short, and each verdict.

[[visual:poster-letter-budget-dry-run]]

### What is the time complexity?

Counting the stock is `O(S)` for a stock of length `S`. Each poster of length `P` costs `O(P)` to count plus 26 comparisons. So the time complexity is `O(S + total poster length + 26 · t)`, about `7·10^5 + 2.6·10^5` steps at the largest input. The slow version was `O(S · total poster length)`, about `10^11`.

### What is the space complexity?

`O(1)` extra: two arrays of 26 numbers. The lines themselves take `O(S + P)` while we read them.

### Interesting observations

- **The stock is a bag, not a string.** Once we see that only the counts matter, the problem becomes 26 subtractions per poster.
- **Fixed things are computed once.** This is the same habit as reading the input once or computing a prefix once: anything that does not depend on the loop variable belongs before the loop.
- **Two bags are compared box by box.** The same 26-box comparison answers "is it an anagram?" (all boxes equal), "can I make one word from another?" (every need ≤ have) and "how many letters are missing?" (sum of the positive differences).
- The answer adds up **stickers**, so the size of each difference matters, not just whether it is positive.
- The same program works for any number of posters, because the cost of one poster depends only on its own length, never on the stock size.

### Common mistakes

- Walking the stock again for every poster, or for every letter of a poster: correct, and far too slow.
- Counting spaces as letters, so every space adds one to the answer, or `c − 'a'` on a space crashing the program.
- Printing the number of short **letters** instead of the number of missing **stickers**.
- Taking stickers out of `have` and never putting them back, so later posters see a smaller stock.
- Forgetting to reset `need` between posters.
- Reading posters with `cin >> word`, which splits a poster into its words.
- Forgetting to eat the newline after `t`, so the first poster is read as an empty line.

### Edge cases our tests check

A stock of one letter, a poster of one letter, posters that use exactly the whole stock, posters that are one or two stickers short, the same poster many times (to catch a stock that gets used up), posters full of one repeated letter, a stock with only five kinds of letters, posters with many spaces, the largest stock of `2·10^5` letters, a single poster of `2·10^5` characters, and `10^4` short posters.

### How each wrong program is caught

- The program that walks the stock for every poster letter passes every small test. Only the big tests, with a full stock and `5·10^5` poster letters, catch it, by time.
- The program that counts spaces fails on the first sample already: `diwali sale` has one space, so it prints `NO 1` instead of `YES`.
- The program that counts short letters fails on `bubble tea`, where one letter is short by 2. Tests where every short letter is short by exactly 1 would not catch it, so we made sure many tests have bigger gaps.
- The program that uses up the stock fails on the second sample, where `mela` comes twice, and on the test with the same poster five times.

### Interview follow-ups

- "The shop sells stickers in packs of 5 of the same letter. How many packs must it buy?" For each letter the packs are `ceil(extra_i / 5)`, so add `(extra_i + 4) / 5` per letter instead of `extra_i`.
- "Posters are done one after another and the stock is really used up." Then subtracting from `have` is the right thing, and the order of the posters matters.
- "Capital letters and digits are allowed too." Use a bigger table, for example 128 boxes by character code, and skip spaces explicitly.
- "What is the most posters we can make from the stock, if all posters are the same text?" For each letter the poster needs, `have[i] / need[i]` copies are possible; the answer is the smallest of these.

**Reflection links a new idea to an old one: this is the 26-box anagram count from the patterns chapter, used to compare two bags of letters, plus the habit of computing the unchanging stock only once.**
