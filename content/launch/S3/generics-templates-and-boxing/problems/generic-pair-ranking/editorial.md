## Problem

**You get `n` entries, each a team name and its points. Print all entries sorted by points, highest first. When two entries have the same points, the name that comes first in dictionary order goes first.**

```
Input:
5
ravi 300
anu 300
kabir -20
zoya 2147483647
dev 300

Output:
zoya 2147483647
anu 300
dev 300
ravi 300
kabir -20
```

Zoya has the most points, so she is on top. Three teams have 300 points; among them the order is by name: anu, dev, ravi. Kabir, with −20, is last.

## Understand The Problem

Let's not jump to code. Sorting looks like a one-line job, and that is exactly when small mistakes slip in. Let's read slowly and ask questions first.

> **Note:** This problem has two keys: points first, name second. Every sorting problem with a tie-break is really a question about one function: "does entry x come before entry y?". Get that function right and the rest is a library call.

Break the statement into parts:

- **Each entry is a pair.** A name (text) and points (a whole number). Two values of two different types that travel together. That is what a generic `Pair<A, B>` is for.
- **Higher points first.** So the main order is descending, not the usual ascending.
- **Ties by name, A to Z.** For equal points, the order is ascending in dictionary order.
- **Print every entry.** Nothing is merged or removed.

The shape of the solution, before we know it:

```
read n pairs (name, score)
sort them with the rule "x before y?"
print each pair as "name score"
```

### Questions about the input

- How many entries? **1 to 4 · 10^4.**
- How long is a name? **1 to 10 lowercase letters.**
- Can two entries share a name? **Yes.** Even the same name with the same points can appear twice.
- What is the range of points? **From −2147483648 to 2147483647.** That is exactly the range of a 32-bit `int`, from −2^31 to 2^31 − 1.
- Can points be negative? **Yes.** Penalties can push a team below 0.

### Questions about the output

- One line per entry, `name score`, in the sorted order.
- What if two entries are identical, like `aman 50` twice? Then both lines are the same text, so their order does not matter. The output is still unique.

So every score fits in an `int`. Keep that in mind; it will matter in a surprising way.

## Coming Up With The Solution

Let's try a few small cases by hand.

**Example 1:** `b 5`, `a 9` → `a 9`, `b 5`.

**Why this example?** It has no tie. It checks that the order is descending: 9 before 5, even though `b` came first in the input.

**Example 2:** `ravi 300`, `anu 300`, `dev 300` → `anu 300`, `dev 300`, `ravi 300`.

**Why this example?** All points are equal, so only the name decides. The input order is not the answer. Also, 300 is outside −128..127; we will see why that number range matters in Java.

**Example 3:** `ab 1`, `a 1` → `a 1`, `ab 1`.

**Why this example?** One name is the start of the other. In dictionary order the shorter one comes first.

**Example 4:** `meena -2147483648`, `om 2147483647` → `om 2147483647`, `meena -2147483648`.

**Why this example?** These are the two ends of the `int` range. Each value fits in an `int`, but the gap between them is 2^32 − 1, which does not. Any code that subtracts two scores breaks here.

Now let's sort the first sample fully by hand. The entries are ravi 300, anu 300, kabir −20, zoya 2147483647, dev 300.

- The highest score is 2147483647. Only zoya has it, so zoya is first.
- The next score is 300. Three teams have it: ravi, anu, dev. Sorted by name: anu, dev, ravi. They take places 2, 3 and 4.
- The last score is −20. Only kabir has it, so kabir is fifth.

Observations:

- The whole rule fits in one function. Entry x comes before entry y if x has more points, or if the points are equal and x's name is smaller.
- This rule never says "x before y" and "y before x" at the same time, and if x is before y and y is before z, then x is before z. That makes it a valid order for any sort.
- Two entries that are neither before nor after each other have the same points and the same name. They print as the same text, so we do not need a stable sort.

Let's write that function in plain words:

```
ranksBefore(x, y):
    if x.score != y.score: return x.score > y.score
    return x.name < y.name
```

Note: it **compares** scores. It never subtracts them. Hold on to that.

Why is this a valid order? Check the two rules a sort needs.

- **Never both ways.** If x has more points than y, then y does not have more points than x. If the points are equal, the names decide, and two names cannot each be smaller than the other. So `ranksBefore(x, y)` and `ranksBefore(y, x)` are never both true.
- **Chains hold.** Say x is before y and y is before z. If x has more points than y, and y has at least as many as z, then x has more than z. If x and y have equal points, then x's name is smaller than y's, and y is before z either by points (so x is too) or by a still bigger name (so x's name is smaller than z's). Every case ends with x before z.

These two rules are what "a valid comparator" means in every language.

### Brute force

The simplest correct method is selection sort. In each round, scan all entries not yet printed, pick the one that ranks first, print it and remove it.

```
while entries are left:
    best = first entry left
    for each other entry e left:
        if ranksBefore(e, best): best = e
    print best and remove it
```

Let's run it on the sample. Round 1 scans 5 entries and picks zoya. Round 2 scans the 4 left: ravi 300, anu 300, kabir −20, dev 300. Ravi is the first best. Anu has the same points and a smaller name, so anu becomes best. Kabir has fewer points. Dev has the same points as anu but a bigger name, so anu stays. Round 2 prints anu. Round 3 prints dev, round 4 ravi, round 5 kabir. Correct.

How slow is it? Round 1 does n − 1 compares, round 2 does n − 2, and so on: about n · n / 2 in total. For n = 4 · 10^4 that is 8 · 10^8 compares. Python manages about 10^7 simple steps per second, so this takes over a minute. Even C++ would be close to its limit. Selection sort is good for checking our rule on small inputs, not for the real tests.

A tempting shortcut is to sort by points only and hope ties come out right. In the sample, ravi, anu and dev have 300 points. A sort that looks only at points may leave them as ravi, anu, dev (the input order) or any other order. **But this gives the wrong answer!** The expected order is anu, dev, ravi. The tie-break is part of the rule, not decoration.

### Optimal

Use the library sort with our rule. A good sort needs about n · log₂ n compares. For n = 4 · 10^4, log₂ n is about 15, so that is roughly 6 · 10^5 compares, each comparing two numbers and at most 10 letters. That is a few milliseconds.

Now the interesting part: how to write the pair and the rule in C++ and Java, and the traps each language sets.

**C++: a template `Pair<A, B>`.**

```
template <typename A, typename B>
struct Pair {
    A first;
    B second;
};
```

`Pair<string, int>` is a name and a score. The same template can be `Pair<int, int>` for an edge or `Pair<string, double>` for a price list; the compiler writes a separate struct for each type pair you use, at no cost while the program runs. The rule is a function template too:

```
template <typename A, typename B>
bool ranksBefore(const Pair<A, B>& x, const Pair<A, B>& y) {
    if (x.second != y.second) return x.second > y.second;
    return x.first < y.first;
}
```

and we call `sort(pairs.begin(), pairs.end(), ranksBefore<string, int>)`.

Why not `std::pair<int, string>` with its built-in `<`? That `<` sorts by the first value ascending, then the second ascending. To get "highest score first" you would store `-score`. **But for −2147483648, `-score` overflows `int`**: the true value 2147483648 does not fit, and the result is undefined. You could store `-(long long)score`, but a comparator says what you mean and has no such corner.

> **Note:** A C++ comparator must mean "strictly before". Using `>=` instead of `>` breaks the rules `std::sort` depends on and can even crash the program.

**Java: a generic class `Pair<A, B>`.**

```
static final class Pair<A, B> {
    final A first;
    final B second;
}
```

Java generics accept only objects, so the score cannot be `int`. It becomes `Integer`, the wrapper class, and Java boxes each `int` for us when we write `new Pair<>(name, score)`. That is fine for 4 · 10^4 entries. But now the comparator works with two `Integer` objects, and that opens two traps.

**Trap 1: `==` on `Integer`.** Suppose the comparator starts like this:

```
if (x.second == y.second) return x.first.compareTo(y.first);
return Integer.compare(y.second, x.second);
```

`==` on two objects asks "are these the same object?". Boxing goes through `Integer.valueOf`, which keeps one shared object for each value from −128 to 127. Larger or smaller values get a new object each time.

Trace it on the sample. Compare ravi 300 and anu 300. Their two `Integer` objects for 300 are different objects, so `==` is false. The code falls to `Integer.compare`, which unboxes, sees 300 and 300 and returns 0: "equal". The names are never looked at. Java's sort is stable, so equal entries stay in input order: ravi, anu, dev. Wrong.

The nasty part: for the second sample, where the tie is at 5 points, both 5s are the same cached object, `==` is true, and the names are compared. That test passes. The bug only shows for ties outside −128..127.

**Trap 2: subtracting scores.** A common short comparator is:

```
int d = y.second - x.second;
if (d != 0) return d;
return x.first.compareTo(y.first);
```

The idea: a positive `d` means y has more points, so x goes after y. With small scores it works. Now take x = om 2147483647 and y = meena −2147483648. The true gap is −2147483648 − 2147483647 = −4294967295. That does not fit in an `int`. Java wraps it: −4294967295 + 2^32 = 1. So `d` is 1, positive, and the sort puts om **after** meena. Wrong.

It gets worse. The rule now says different things for different pairs, so it is not a valid order. On large inputs Java's sort may notice and throw `IllegalArgumentException: Comparison method violates its general contract!`.

> **Note:** Every score fits in an `int`, but the difference of two scores needs 33 bits. "The values fit" never means "the arithmetic on them fits".

**The fix for both:**

```
int byScore = Integer.compare(y.second, x.second);
if (byScore != 0) return byScore;
return x.first.compareTo(y.first);
```

`Integer.compare` unboxes both and compares the values with `<` and `>`. No reference compare, no subtraction. Swapping x and y in the first line gives the descending order. The same rule can be written with the library helpers: `Comparator.comparing((Pair<String, Integer> p) -> p.second).reversed().thenComparing(p -> p.first)`. Both are correct; the explicit version is easier to debug.

**What does boxing cost here?** Each `Integer` is a small object, about 16 bytes, plus the reference to it. For 4 · 10^4 entries that is well under 1 MB and some extra work for the garbage collector. Fine. If n were 10^7, we would choose primitives on purpose: a non-generic `record Entry(String name, int score)` keeps the score as a plain `int`, uses less memory, and makes trap 1 impossible. Generics are a tool, not a rule.

**Python and JavaScript.** Python ints never overflow, so the key `(-score, name)` is safe there: it sorts by `-score` ascending (that is, score descending), then name ascending. JavaScript numbers are exact up to 2^53, so subtraction would be safe too, but we still write the two-step compare so the code reads the same in every language.

**Another correct way: two stable sorts.** First sort all entries by name, A to Z. Then sort them again by score, highest first, with a **stable** sort, one that never reorders entries it sees as equal. The second sort puts scores in order, and inside one score it keeps the name order left by the first sort. On the sample: by name gives anu, dev, kabir, ravi, zoya; the stable sort by score then gives zoya, anu, dev, ravi, kabir. Correct. This trick is handy in spreadsheets and in database queries, but it sorts twice and depends on stability. One comparator is simpler and faster.

**Why the rule gives the right answer.** The rule orders entries exactly like the pairs (−score, name) in dictionary order: first by −score, then by name. Dictionary order on pairs is a total order, so the sort's result is fully decided, except between entries that are equal on both keys. Such entries print the same line, so the output is unique.

## Writing The Solution

Sanity checks first:

- Is the score compared, never subtracted? In C++ and C, is there no `-score` that could overflow?
- In Java, is every compare of `Integer` done with `Integer.compare`, `compareTo` or `equals`, never with `==`?
- Is the order descending by score and ascending by name, not the other way round?
- Is the output built in one string and printed once?

[[code-tabs]]

> **Note:** The C reference has no templates, so it uses a plain struct and `qsort`. Its comparator returns −1, 1 or `strcmp`, again without subtracting scores.

## Testing / Reflection

Let's run the code on the first sample: read the 5 pairs, sort once, then print in rank order.

[[visual:ranking-dry-run]]

**Time complexity:** O(n log n) compares for the sort. Each compare looks at two numbers and at most 10 letters, so the total is about O(10 · n log n), a few milliseconds for n = 4 · 10^4. Reading and printing are O(n).

**Space complexity:** O(n) for the pairs and the output.

Interesting observations:

- **A sort is only as good as its comparator.** The library does the hard part; our job is one small, correct function.
- **Templates and generics package two values without a new class each time.** `Pair<string, int>` here, `Pair<int, int>` for an edge list tomorrow.
- **Java generics bring boxing, and boxing brings `Integer` objects.** Treat them as objects: `Integer.compare` or `equals`, never `==`.
- **Fits is not the same as safe.** Every score fits in 32 bits; the difference of two scores does not.
- **Tests with small numbers hide both Java bugs.** Ties inside −128..127 and gaps under 2^31 pass. Good tests use 300 and the ends of the range.
- **Each wrong program fails a different test.** The no-tie-break sort fails the first sample. The `==` version fails the first sample too, but passes the second, where the tie is at 5. The subtraction version passes the first sample and fails the second, where the gap between om and meena is 2^32 − 1. One sample alone would let a bug through; that is why we test both kinds of danger.

Common mistakes:

- No tie-break, or the tie-break in the wrong direction.
- `x.second == y.second` on `Integer` in Java.
- `return b - a;` as a comparator.
- Storing `-score` in a 32-bit type in C++ or Java.
- Using `>=` instead of `>` in a C++ comparator.

Related problems in this chapter: `bigger-of-two-any` (one template, two types) and `same-number-check` (the `Integer ==` trap on its own).

Interview follow-ups:

- **Only the top k entries?** Use `partial_sort` in C++, or keep a heap of size k. That is O(n log k) instead of O(n log n).
- **A third key, such as entry time?** Add one more `if` before the name compare, in the order of importance. The pair becomes a small class, or `Pair<String, Pair<Integer, Integer>>` if you like nesting.
- **Scores up to 10^18?** Use `long long` / `Long`, and `Long.compare` in Java. The subtraction trap gets even easier to hit.
- **Names Z to A on ties?** Swap only the name compare: `return x.name > y.name;`. The score part stays the same. Each key has its own direction.
- **Keep input order on full ties?** Sort with a stable sort (`stable_sort` in C++, any object sort in Java) and leave equal entries alone.

**Revision card:** sort pairs with one rule: `if (x.score != y.score) return x.score > y.score; return x.name < y.name;`. In Java use `Integer.compare`, never `==` or `b - a` on scores.

**Compare, don't subtract; and in Java, compare values, not boxes.**
