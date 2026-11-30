## Problem

**You get `n` readings. Print the reading that appears the most times and its count. If several readings share the top count, print the smallest of them.**

```
Input:
7
4 -2 4 9 -2 4 7

Output:
4 3
```

The reading 4 appears 3 times. −2 appears 2 times, and 9 and 7 appear 1 time each. No other reading comes close, so the answer is `4 3`.

## Understand The Problem

Let's not jump to code. "Find the most common value" sounds like one line of work. The details are in the tie rule and in the size of the input. Let's read slowly and ask questions first.

> **Note:** In an interview, always ask "what if there is a tie?" for any "find the best" task. Here the statement answers it: the smallest reading wins. A solution that ignores this line is wrong on every tie.

Break the statement into parts:

- **We count how many times each reading appears.** The order of the readings in the input does not matter for the count.
- **The answer is the reading with the largest count,** printed together with that count.
- **A tie goes to the smallest reading.** Smallest as a number, so −5 is smaller than 2.
- **Readings can be negative.** A reading is a difference from a reference weight, so −2 is a normal value.

The shape of the solution, before we know it:

```
read n readings -> find how often each one appears -> pick the top count, smallest reading on a tie -> print
```

### Questions about the input

- How many readings? **From 1 to 10^5.**
- How big is a reading? **From −10^9 to 10^9.** A 32-bit `int` holds up to 2147483647, so an `int` is enough.
- Can readings repeat? **Yes, that is the whole point.** A reading can appear from 1 time up to n times.
- Can all readings be different? **Yes.** Then every count is 1, and the answer is the smallest reading with count 1.

### Questions about the output

- Is the answer unique? **Yes.** The tie rule decides between equal counts, and 2 different readings can't both be the smallest.
- How large is the count? **At most n = 10^5.** It fits in an `int`.
- Does the order of the input matter? **No.** Only how many times each reading appears. That is a hint: we are free to reorder the readings if it helps.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try a few small cases by hand.

**Example 1:** `4 -2 4 9 -2 4 7` → `4 3`.

**Why this example?** There is a clear winner, and a negative reading is in second place. It checks that we count correctly before any tie matters.

**Example 2:** `500 300 500 300 800 800` → `300 2`.

**Why this example?** All 3 readings appear 2 times. Only the tie rule can decide, and it picks 300. These values are also above 127, and we will see soon why that matters in Java.

**Example 3:** `9 8 7 6 5` → `5 1`.

**Why this example?** Every reading is different, so every count is 1. The answer is the smallest reading, even though it is the last one in the input.

**Example 4:** `7 7 7 7 7` → `7 5`.

**Why this example?** There is only 1 distinct reading. Its count is n, the largest count possible.

How did we count by hand? For Example 1 we probably wrote the readings in order first: −2, −2, 4, 4, 4, 7, 9. Then counting is easy. Equal readings stand next to each other, so each value forms 1 **block**, and the count of a value is the length of its block.

Let's walk Example 1 that way. Sorted, the list is `-2 -2 4 4 4 7 9`.

- The block of −2 covers indexes 0 to 1: count 2. It is the first block, so best = −2 with count 2.
- The block of 4 covers indexes 2 to 4: count 3. 3 is more than 2, so best = 4 with count 3.
- The block of 7 covers index 5: count 1. Not more than 3, so nothing changes.
- The block of 9 covers index 6: count 1. Nothing changes.

The answer is `4 3`.

Observations:

- After sorting, each distinct reading is 1 block, and we can measure all the blocks in 1 walk.
- A block can have length 1. A reading that appears once is still a block, and when all counts are 1 it is even the answer.
- We walk from the smallest reading to the largest.
- So if a later block has the **same** count as the best so far, its reading is **larger**. The tie rule says the earlier, smaller one must stay.

Here is the tempting wrong turn. It feels natural to write `if (count >= bestCount)`, "at least as good, so take it". **But this gives the wrong answer!** Walk Example 2 with it. Sorted: `300 300 500 500 800 800`. The block of 300 has count 2 and becomes the best. The block of 500 also has count 2, and `>=` lets it replace 300. Then 800 replaces 500. The program prints `800 2`, the **largest** tied reading, the exact opposite of the rule. With `>` instead, 500 and 800 can't replace 300, and we print `300 2`.

Why is `>` always right? Take the readings with the top count. Our walk meets the smallest of them first, because the list is sorted. At that moment its count is larger than every count before it, so it becomes the best. Every later block has a count that is at most the same, so `>` never replaces it. The best at the end is the smallest reading with the top count.

### Brute force

The plain way does not sort. For every reading, scan the whole list and count how many times it appears. Keep the best, with the tie rule:

```
best = none
for each reading v:
    c = number of readings equal to v      # a full pass over the list
    if c > bestCount or (c == bestCount and v < best):
        best, bestCount = v, c
```

It is clearly correct: it computes the true count of every reading and compares them all. The problem is speed. Each of the n readings costs a full pass of n steps, so the work is n · n = n^2. For n = 10^5 that is 10^10 comparisons. Even at 10^9 simple steps per second, that is about 10 seconds in C++, and much more in Python. The limit is 1 second.

> **Note:** "For each item, scan all items" is the most common hidden O(n^2). A library call such as Python's `list.count` or Java's `Collections.frequency` inside a loop is still a full pass each time. It just hides the inner loop.

We keep the brute force anyway. It is short and obviously right, so it checks the fast solution on small tests.

What about a counting array, `cnt[v]++` for every reading? That is O(n) and works well when the values are small, for example marks from 0 to 100. Here a reading can be anything from −10^9 to 10^9. That is 2 · 10^9 + 1 possible values, so the array would need about 8 GB of `int` counters. Most of them would stay 0, because there are only 10^5 readings. The range of the values, not their number, rules this idea out.

### Optimal

Sort the readings, then walk the blocks. Sorting makes about n · log2(n) comparisons. For n = 10^5, log2(n) is about 17, so that is about 1.7 · 10^6 comparisons. The walk is O(n): the inner loop moves `j` forward, and the outer loop jumps `i` to `j`, so every index is visited once. In all, O(n log n), far below 10^10.

**The C++ template.** The walk does not care what a reading is. It needs only 2 things from the type: `<`, so that `sort` can order the items, and `==`, so that the walk can find where a block ends. So we write it once, for any type `T`:

```cpp
template <typename T>
pair<T, int> mostFrequent(vector<T>& items) {
    sort(items.begin(), items.end());
    T best = items[0];
    int bestCount = 0;
    size_t i = 0;
    while (i < items.size()) {
        size_t j = i;
        while (j < items.size() && items[j] == items[i]) j++;
        int count = (int)(j - i);
        if (count > bestCount) { best = items[i]; bestCount = count; }
        i = j;
    }
    return {best, bestCount};
}
```

`main` calls it with a `vector<int>`, so the compiler makes a version with `T = int`. The same function would work, unchanged, for `vector<long long>` or for `vector<string>` of product codes: strings have `<` and `==` too. A template is a promise: "give me any type with these operations, and I will work". If you call it with a type that has no `<`, the program does not compile.

2 small details. The vector is passed by reference, `vector<T>&`, so we sort the caller's vector instead of copying 10^5 values first. And `bestCount` starts at 0, so the first block always becomes the best.

**The Java choice: `int[]` on purpose.** Java generics need object types, so a generic version would use `Integer`. The reference does not. It reads the readings into a plain `int[]` and calls `Arrays.sort(a)`. This is a deliberate primitive choice, for 3 reasons.

- **Memory.** An `int[]` of 10^5 values takes 400 KB. An `Integer[]` takes 10^5 references plus up to 10^5 separate objects of about 16 bytes each: about 2 MB, 5 times more.
- **Speed.** `Arrays.sort` on `int[]` compares raw numbers in place. On `Integer[]` it compares objects through `compareTo` and jumps around the heap to reach each box.
- **Correctness.** On `int` values, `a[j] == a[i]` compares numbers. On `Integer` objects, the same `==` compares something else, as we will see now.

**The `Integer == Integer` trap.** Here is a Java version that looks the same as the reference, except that the array holds boxes:

```java
Integer[] a = new Integer[n];
// ... a[i] = value;   (autoboxing: Integer.valueOf(value))
Arrays.sort(a);
while (j < n && a[j] == a[i]) j++;   // compares 2 boxes, not 2 numbers
```

On objects, `==` asks "are these the same object?", not "do they hold the same number?". Each `a[i] = value` boxes the value with `Integer.valueOf`. For values from −128 to 127, Java does not make a new box: it hands out a shared one from a ready-made **cache**. So 2 readings of 4 get the same box, `==` is true, and the code seems to work. For 500, every `valueOf(500)` makes a new box. 2 readings of 500 are 2 different objects, and `==` is false even though both hold 500.

Run Example 2 through this code. After sorting, the array is 300, 300, 500, 500, 800, 800, but in 6 different boxes. Every block stops after 1 item, so every count is 1. The first block, 300, becomes the best, and the program prints `300 1` instead of `300 2`. On Example 1, with small values like 4 and −2, it prints the right answer. That is what makes this bug dangerous: it passes every small test you try by hand.

> **Note:** On Java `Integer`, `Long` and other boxes, `==` compares references. It happens to work from −128 to 127 because of the cache, and fails from 128 on. Compare boxes with `.equals()`, or unbox them to `int` first, or keep primitives in an `int[]`.

**The generic Java version, done right.** Sometimes you do want 1 method for many types, for example for `String` codes too. Then write it with a bound and use `.equals`:

```java
static <T extends Comparable<T>> T mostFrequent(T[] items) {
    Arrays.sort(items);
    T best = items[0];
    int bestCount = 0;
    for (int i = 0, j; i < items.length; i = j) {
        for (j = i; j < items.length && items[j].equals(items[i]); j++) { }
        if (j - i > bestCount) { best = items[i]; bestCount = j - i; }
    }
    return best;
}
```

`T extends Comparable<T>` says "any type that can compare itself with `compareTo`", which `Arrays.sort` needs. `.equals` compares values, so `Integer` 500 equals `Integer` 500. It is correct, but for this problem we still pick `int[]`: there is only 1 type, and the primitive is smaller and faster.

**Python, JavaScript and C.** Python's `sort` and `==` work on its integers by value, so the reference is the same walk with no traps. JavaScript has its own trap: `[10, 9].sort()` sorts numbers as **text** and gives `[10, 9]`, because "10" comes before "9" as a string. The JavaScript reference stores the readings in an `Int32Array`, whose `sort()` orders numbers by value. The C reference uses `qsort` with a compare function that returns `(a > b) - (a < b)`. It never subtracts, so a large positive minus a large negative reading can't overflow.

## Writing The Solution

If the walk is clear, the code is short. Sanity checks first:

- Is the list **sorted** before the walk?
- Does the walk replace the best only on a **strictly larger** count (`>`, not `>=`)?
- Does `bestCount` start at 0, so the first block always counts?
- In Java, are the readings in an **`int[]`**, or, if boxed, compared with `.equals`?
- In JavaScript, is the sort numeric?
- Is the input read fast? There can be 10^5 numbers on 1 line. The C++ reference reads it with 1 `fread`, and the Java reference reads bytes instead of using `Scanner`.

[[code-tabs]]

The C++ and Java references match line by line: sort, walk the blocks, keep the strictly longest. The C++ walk lives in a template function and runs with `T = int`. The Java walk lives in `main` and works on `int[]`.

> **Note:** A template states what it needs from `T` by what it uses. Our `mostFrequent` uses `<` and `==` and nothing else. If you can say that list out loud, you know which types the template will accept.

## Testing / Reflection

Let's run the code on 8 readings: `6 2 6 9 2 6 2 1`. Here 2 and 6 both appear 3 times, so the tie rule decides.

[[visual:top-frequency-dry-run]]

After sorting, the list is `1 2 2 2 6 6 6 9`. The block of 1 has count 1 and becomes the first best. The block of 2 has count 3, which is longer, so 2 becomes the best. The block of 6 also has count 3, but 3 is not more than 3, so 2 stays. The block of 9 has count 1. The output is `2 3`.

**Time complexity:** O(n log n) for the sort, about 1.7 · 10^6 comparisons for n = 10^5, plus O(n) for the walk.

**Space complexity:** O(n) for the readings.

Interesting observations:

- **Sorting turns counting into measuring.** After the sort, a count is just the length of a block.
- **The direction of the walk and the `>` work together.** Walking upward with `>` keeps the smallest tied reading. Walking upward with `>=` keeps the largest. One character changes the answer.
- **Java's `==` on boxes is a cache accident.** It works on the values people try by hand, and fails on the values in real data.

How we tested it:

- The brute force, which counts every reading against all the others, checked every small test.
- Tests with ties, some between negative readings, catch a `>=` update.
- Tests with repeated readings above 127 and below −128, for example `127 127 128 128 128`, catch `==` on `Integer`. Large tests with 40 repeated readings near ±10^9 catch it too.
- Tests where the winning block is the first, a middle or the last one after sorting check both ends of the walk. The last block is the one that a loop with an off-by-one error forgets to measure.
- A test with 10^5 readings catches any O(n^2) counting.

Common mistakes:

- Updating the best with `>=` and printing the largest tied reading.
- Comparing `Integer` boxes with `==` in Java.
- Sorting numbers as text in JavaScript.
- Counting each reading with a full pass.

Related problems in this chapter: `same-number-check` (the `Integer == Integer` trap on its own) and `generic-pair-ranking` (a generic type with its own compare rule).

Interview follow-ups:

- **What if a tie must go to the largest reading?** Keep `>`, but walk the sorted list from the end to the start. Or keep the upward walk and use `>=`: now that is exactly what we want.
- **Print every reading with the top count.** Walk once to find the top count, then walk again and print every block of that length. Both walks are O(n).
- **What if the readings were product codes as text?** The C++ template works unchanged with `vector<string>`. In Java use `String[]` and `.equals`, never `==`: 2 equal strings can be 2 different objects too.
- **What if there were 10^7 readings in Java?** Then the primitive choice matters even more. An `int[]` of 10^7 values is 40 MB. An `Integer[]` holds 10^7 references and up to 10^7 boxes of about 16 bytes: about 200 MB, which many judges do not allow. Sorting the boxes would also be several times slower.
- **Can we avoid the sort?** Yes, with a hash map from reading to count, in O(n) expected time. Hash maps come later in this stage; sorting is enough here and needs no extra structure.

**Revision card:** sort, walk the blocks, keep the strictly longest (ascending walk, so ties keep the smaller reading); O(n log n); template needs only `<` and `==`; in Java use `int[]` or `.equals`, never `==` on `Integer`.

**Sort first and equal values line up. Then compare numbers, not boxes, and let `>` keep the smaller value on a tie.**
