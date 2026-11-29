## Problem

**List `n` festival tasks: earlier start first; for the same start, the shorter task first; for the same start and the same length, the name in dictionary order. Print the names.**

```
Input:
5
900 1500 quiz
0 600 tabla
900 1200 rangoli
-300 0 setup
900 1200 dance

Output:
setup
tabla
dance
rangoli
quiz
```

setup starts at −300, before the opening gong, so it is first. tabla starts at 0. Then 3 tasks start at 900. dance and rangoli both last 300 milliseconds, and quiz lasts 600, so quiz is last of the 3. dance and rangoli tie on start and on length, so the name decides: dance before rangoli.

## Understand The Problem

Sorting is one library call. The real work is the **rule** that tells the sort which of 2 tasks goes first. So let's read the rule slowly, part by part.

- **A task is 3 values that belong together.** Start, end and name. We must keep them in one object, or we lose which name had which times.
- **The rule has 3 levels.** First the start. Only when the starts are equal, the length. Only when both are equal, the name.
- **The length is not in the input.** We get the start and the end. The length is `end - start`, and we must work it out.
- **All 3 levels go "small first".** The earlier start, the shorter task and the name that comes first in the dictionary all go first.
- **Every name is different.** So the rule always decides, and the list has exactly one correct order.

The shape of the solution:

```
read n tasks -> keep each task as 1 object -> sort with a 3-level rule -> print the names
```

> **Note:** Before writing any comparator, say every level and its direction out loud: "start ascending, length ascending, name ascending". Then check each one in your code. Most sorting bugs are 1 level missing, in the wrong place, or going the wrong way.

### Questions about the input

- How many tasks? **From 1 to 2 · 10^4.**
- How big are the times? **From −2 · 10^9 to 2 · 10^9.** They are milliseconds from the opening gong. Setup work before the gong has negative times.
- Is the start ever after the end? **No.** Start ≤ end. A task can have length 0: it starts and ends at the same moment, like a single announcement.
- Do the times fit in an `int`? **Yes.** The largest `int` is 2,147,483,647, and 2 · 10^9 is smaller. But the **difference** of 2 times does not always fit. A task from −2 · 10^9 to 2 · 10^9 has length 4 · 10^9. Keep this in mind; it is the trap of this problem.
- What do names look like? **1 to 8 lowercase letters, all different.**

### Questions about the output

- How many lines? **`n`**, 1 name per line, in schedule order.
- Is the order unique? **Yes**, because the names are all different.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's order a few small schedules by hand.

**Example 1:** `900 1500 quiz`, `0 600 tabla`, `900 1200 rangoli`, `-300 0 setup`, `900 1200 dance` → `setup tabla dance rangoli quiz`.

**Why this example?** It uses all 3 levels. The starts −300, 0 and 900 decide most of the order. Inside the group that starts at 900, the length decides that quiz is last. dance and rangoli tie on start and length, so the name decides. rangoli comes before dance in the input, so the input order is not the answer.

**Example 2:** `100 900 drama`, `50 1000 band`, `100 200 mime` → `band mime drama`.

**Why this example?** band is the longest task, 950 milliseconds, but it starts first, at 50, so it is listed first. The start is checked before the length. Then mime and drama both start at 100, and mime is shorter, 100 against 800. Any rule that looks at the length before the start gets this wrong.

**Example 3:** `2000000000 2000000000 close`, `-2000000000 2000000000 guard` → `guard close`.

**Why this example?** It has the 2 extreme times. guard starts at −2 · 10^9 and close at 2 · 10^9, so guard is clearly first. The difference between the 2 starts is 4 · 10^9, and guard's length is also 4 · 10^9. Neither fits in an `int`. This example catches code that subtracts times in 32 bits.

What did we do each time? We took 2 tasks and asked: **which goes first?** Compare the starts; if they differ, the smaller one goes first, and we are done. Else compare the lengths. Else compare the names. A rule that compares level by level and stops at the first difference is called **lexicographic order**, like a dictionary ordering words letter by letter.

A small observation saves a subtraction. When 2 tasks have the **same start**, the shorter one is the one that **ends earlier**. If both start at s, the lengths are e1 − s and e2 − s, and e1 − s < e2 − s exactly when e1 < e2. So the rule "start, then length, then name" orders the tasks exactly like "start, then end, then name". Both are correct. We will write the length version, because it says what the statement says, and we will compute the length safely.

Observations:

- The sort needs only one thing from us: a rule that says whether task `a` goes before task `b`.
- All 3 levels go "small first", so no level needs to be turned around.
- The values fit in 32 bits, but differences of them do not. Every subtraction must be done in 64 bits, or avoided.

### Brute force

The plain way is how you would fill a whiteboard by hand. Look at all tasks, find the one that goes first, write its name, cross it out, and repeat.

```
while tasks are left:
    best = the first task left
    for each task t left:
        if t goes before best:    # start, then length, then name
            best = t
    print best's name and remove it
```

This is **selection sort**. It is clearly correct: each time it prints the task that belongs next.

It needs about n · (n − 1) / 2 comparisons. For n = 2 · 10^4 that is about 2 · 10^8 comparisons. In Python that takes minutes, so it is too slow. It is still useful: on small tests we trust it to check the fast solution.

### Optimal

Library sort does about n · log2(n) comparisons. For n = 2 · 10^4, log2(n) is about 15, so that is about 3 · 10^5 comparisons instead of 2 · 10^8. We only have to give it our rule.

**C++: `sort` with a lambda.** We keep each task in a small `struct Event { int start, end; string name; }`. Then we pass a lambda as the third argument of `sort`. A lambda is a small function written right where it is used. `sort` calls it with 2 tasks and asks: does `a` go **strictly** before `b`?

```cpp
sort(ev.begin(), ev.end(), [](const Event& a, const Event& b) {
    if (a.start != b.start) return a.start < b.start;
    long long la = (long long)a.end - a.start, lb = (long long)b.end - b.start;
    if (la != lb) return la < lb;
    return a.name < b.name;
});
```

Look at the length line. `a.end - a.start` with 2 `int` values is computed as an `int`, and for guard it would be 4 · 10^9, which overflows. In C++ signed overflow is undefined behaviour, so the program may print anything. The cast `(long long)a.end` makes the subtraction happen in 64 bits. One cast on the left side is enough, because the other side is then converted too.

**Why is this a strict weak ordering?** `sort` trusts its comparator to follow 3 rules. First, no task goes before itself: for `a` and `a`, every level is equal, and the last line returns `a.name < a.name`, which is false. Second, if `a` goes before `b` and `b` before `c`, then `a` goes before `c`. That holds because we compare a fixed list of keys (start, length, name) in order, and each key is compared with a true `<` on numbers or strings. Comparing such lists level by level is transitive, just like dictionary order. Third, "neither goes before the other" must also chain: here it only happens when all 3 keys are equal, which means the same task. Every level uses `<`, never `<=`, and moves on only when the 2 values are equal. That is the whole recipe for a safe comparator.

> **Note:** A C++ comparator must answer "strictly before". If you write `<=` anywhere, then a task "goes before itself", and `sort` may read past the end of the array or loop badly. Use `<` at every level and `!=` to decide when to move to the next level.

**Java: a comparator that compares, never subtracts.** In Java the rule is a `Comparator`, a lambda that returns a negative number if `a` goes first, a positive number if `b` goes first, and 0 if they are equal.

```java
Arrays.sort(ev, (a, b) -> {
    if (a.start() != b.start()) return Integer.compare(a.start(), b.start());
    if (a.length() != b.length()) return Long.compare(a.length(), b.length());
    return a.name().compareTo(b.name());
});
```

Here `Event` is a `record`, and its method `length()` returns `(long) end - start`, a `long`. `Integer.compare(x, y)` returns −1, 0 or 1 by comparing, so it can never overflow. The rule is a consistent total order for the same reasons as in C++: each level is a real comparison, and we move on only on a tie. Java can also build it as a chain: `Comparator.comparingInt(Event::start).thenComparingLong(Event::length).thenComparing(Event::name)`. Both forms are fine.

Now the famous Java shortcut: `return a.start - b.start;`. It looks shorter, and it works on small numbers. **But this gives the wrong answer!** Take Example 3. For close against guard it computes 2,000,000,000 − (−2,000,000,000) = 4,000,000,000. That is bigger than 2,147,483,647, so the `int` wraps around: the result is 4,000,000,000 − 4,294,967,296 = −294,967,296. A negative number means "close goes first", which is wrong. The output becomes `close guard`. Worse, the subtraction can break the order itself. Take 3 tasks that start at −2 · 10^9, 0 and 2 · 10^9; call them A, B and C. A against B gives −2 · 10^9, which fits, so A goes first. B against C gives −2 · 10^9 too, so B goes first. But A against C gives −4 · 10^9, which wraps to +294,967,296, so C goes before A. The rule now says A before B, B before C, and C before A. That is a circle, not an order. No list can obey it, so the sort has no correct answer to find. Java's sort may give a wrong list, or it may even stop with "Comparison method violates its general contract!".

> **Note:** In Java, never return `x - y` from a comparator unless you have proved the difference fits. Use `Integer.compare`, `Long.compare`, or the `Comparator.comparing...` chain. In C++, a comparator returns `bool`, so the subtraction trap shows up in computed keys like the length instead.

**Python and JavaScript.** Python sorts tuples level by level, and its integers never overflow. The key `(start, end - start, name)` and `rows.sort()` are the whole solution. In JavaScript every time and every length is far below 2^53, so plain numbers hold them exactly, and `a.start - b.start` is safe there. Names are compared with `<` and `>`.

Let's check the rule on Example 2. The keys are (100, 800, drama), (50, 950, band) and (100, 100, mime). The smallest start is 50, so band is first. drama and mime tie on start 100, and 100 < 800, so mime is next. The list is band, mime, drama. Correct.

Now the other tempting wrong turns.

The first is to put the levels in the wrong order: key (length, start, name). It feels natural to think "short tasks first". In Example 2 it gives mime (100), drama (800), band (950). band, which starts first, ends up last. The statement says the start decides first, so the start must be the first level.

The second is to stop after 2 levels. A comparator that checks start and length and then says "equal" looks finished. But dance and rangoli tie on both. `stable_sort` in C++ and `Arrays.sort` on objects in Java keep equal items in their input order, so rangoli stays before dance, and the list is wrong. Plain `std::sort` is not even stable, so such ties could land in any order.

> **Note:** "Stable" means equal items keep their input order. A stable sort is useful when the input order is the tie rule. Here the statement gives its own tie rule, the name, so the name must be inside the comparator.

## Writing The Solution

The code is short once the rule is clear. Sanity checks first:

- Are the levels in the order **start, then length, then name**?
- Does every level go "small first"?
- Is the length computed in 64 bits: `long long` in C++, `long` in Java?
- In C++, does the lambda use `<` at every level and never `<=`?
- In Java, does the comparator use `Integer.compare` and `Long.compare`, never a subtraction?
- Is the input read fast, and the output built in one string and printed once?

[[code-tabs]]

The C++ and Java solutions have the same shape: read 3 values, store 1 object, sort with a 3-level rule, print the names. The C++ reader handles the minus sign by hand. In Java, `Integer.parseInt` reads negative numbers directly. The C solution keeps the start and the length as `long long` inside a `struct` and gives `qsort` a compare function that returns −1, 0 or 1 at each level, with `strcmp` for the names.

## Testing / Reflection

Let's run the code on Example 1 and watch each task being stored, the sort, and the final list.

[[visual:schedule-dry-run]]

The 5 keys are (900, 600, quiz), (0, 600, tabla), (900, 300, rangoli), (−300, 300, setup) and (900, 300, dance). After the sort, setup and tabla come first by start. The 3 tasks at 900 are ordered by length: dance and rangoli (300) before quiz (600). dance and rangoli tie on length too, so the name puts dance first.

**Time complexity:** O(n log n) comparisons for the sort, about 3 · 10^5 for n = 2 · 10^4. Each comparison looks at 2 numbers, 2 lengths and at most 8 letters, so it is O(1). Reading and printing are O(n).

**Space complexity:** O(n) for the tasks and the output.

Interesting observations:

- **The rule is the whole problem.** Every wrong solution here sorts correctly; it just sorts by a wrong rule.
- **Same start makes length and end the same test.** So (start, end, name) is an equally correct key, and it needs no subtraction at all.
- **Values that fit can still overflow.** 2 · 10^9 fits in an `int`, but the gap between 2 such values does not.

How we tested it:

- The brute force, a plain selection sort with the rule written out, checked every small test.
- Tests where a long task starts early and a short task starts late catch a rule that puts the length first.
- Tests with many tasks tied on start and length, given in reverse name order, catch a missing name level.
- Tests with starts near −2 · 10^9 and near 2 · 10^9 catch a subtracting comparator.

Common mistakes:

- Sorting by length first because "short tasks first" sounds right.
- Leaving out the name and hoping the input order settles ties.
- Returning `a.start - b.start` in a Java comparator.
- Computing `end - start` in `int`.
- Using `<=` in a C++ comparator.

Related problems in this chapter: `interval-end-order` (intervals ordered by where they end) and `stable-roll-call` (when the input order itself is the tie rule).

Interview follow-ups:

- **What if 2 tasks may have the same name, and full ties must keep the input order?** Add the input index as a 4th level: (start, length, name, index). Then the rule never says "equal" for 2 different tasks, and you do not depend on the sort being stable.
- **What if the screen shows the longest task first for the same start?** Turn only that level around: compare `lb < la` in C++, or `Long.compare(b.length(), a.length())` in Java. In Python, use `-(end - start)` in the key.
- **What if new tasks arrive one by one, and the list must stay sorted?** Sorting again each time costs O(n log n). Keep the tasks in a `std::set` with the same comparator, or a `TreeSet` in Java, and each insert costs O(log n).
- **What if you must print the start and end too, not only the name?** Nothing changes in the rule. Keep the 3 values in the object and print them from it. This is one more reason to keep a task as 1 object and never sort the 3 columns apart.
- **What if times can be any 64-bit value?** Then even `long long` subtraction can overflow. Compare (start, end, name) instead, which needs no subtraction at all.

**Revision card:** sort by (start, end − start, name) with `<` at every level; compute the length in 64 bits; in Java compare with `Integer.compare` and `Long.compare`, never by subtracting.

**A comparator should compare, not subtract: say every level, keep its direction, and let the library sort do the rest.**
