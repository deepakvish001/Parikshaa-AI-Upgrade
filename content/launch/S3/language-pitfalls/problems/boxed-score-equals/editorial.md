## Problem

**Given 2 copies of a leaderboard with `n` ranks, each rank holding a player name and a number of points, count the ranks where the 2 copies have the same name, the ranks where they have the same points, and the ranks where they have both.**

```
Input:
4
asha 120
ravi 95
meera 300
dev 50
asha 120
ravi 300
meera 300
kabir 50

Output:
3 3 2
```

Rank 1 is `asha 120` on both servers: same name and same points. Rank 2 has the same name, `ravi`, but 95 against 300. Rank 3 is `meera 300` on both. Rank 4 has the same points, 50, but `dev` against `kabir`. So 3 ranks share the name (1, 2, 3), 3 share the points (1, 3, 4), and 2 share both (1 and 3).

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **We compare rank by rank.** Rank `i` of server A is compared only with rank `i` of server B. We never search for a name somewhere else in the list.
- **3 separate counts.** A rank with the same name and different points adds to the 1st count only. A rank with the same points and a different name adds to the 2nd count only. A rank that agrees on both adds to all 3 counts.
- **Names are words.** 1 to 10 lowercase letters. A name can appear many times in the same list.
- **Points are whole numbers from 0 to 10^6.** They fit easily in an `int`.

The shape of the solution, before we know it:

```
read both lists -> for each rank i: compare the names, compare the points -> add to the counts -> print 3 numbers
```

There is no algorithm to find here. There is only 1 question: what does "the same" mean to your language?

> **Note:** This chapter is about traps of the language. In Python and JavaScript, `==` (or `===`) on a string or a number compares the contents. In Java, `==` on an object compares whether 2 references point to the same object. A `String` and an `Integer` are objects. In C++, `==` on a `std::string` compares the contents, but `==` on 2 `char` pointers compares 2 addresses. The wrong solutions of this problem are 1 character away from the right ones.

### Questions about the input

- How many ranks? **Up to 20000.** That is 40000 lines of input in total, about 0.5 MB. We read it once.
- How long is a name? **1 to 10 lowercase letters.** No spaces, so a name is 1 token.
- How big are the points? **0 to 10^6.** Many of them are above 127, which matters a lot in Java, as we will see.
- Are the names in server B "the same strings" as in server A? They are read separately from the input, so in Java and C++ each one is its own separate piece of memory, even when the letters are equal.

### Questions about the output

- How many lines? **Exactly 1:** the 3 counts, separated by 1 space, in the order name, points, both.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the sample → `3 3 2`.

**Why this example?** It has every kind of rank: both equal (rank 1 and rank 3), only the name equal (rank 2), and only the points equal (rank 4). The equal points include small values, 120 and 50, and 1 larger value, 300. A program that gets small points right and larger points wrong will show it here.

**Example 2:** server A `zoya 128`, `zoya 1000000`, `om 127` and server B `zoya 128`, `ira 1000000`, `om 127` → `2 3 2`.

**Why this example?** It sits exactly on an edge of Java: 127 and 128. All 3 ranks have equal points, and the largest value allowed, 1000000, is among them. A program that thinks 128 and 128 are different, while 127 and 127 are the same, prints `2 1 1` here.

**Example 3:** server A `neel 0`, `neel 5` and server B `neel 7`, `neel 5` → `2 1 1`.

**Why this example?** The same name appears on both ranks of the same list. Points 0 are allowed. Only rank 2 agrees on both. It is the smallest case where all 3 counts differ from each other: 2, 1 and 1.

What did our hands do? We looked at the letters of 2 names and asked "same letters?". We looked at 2 numbers and asked "same value?". We never asked "is this the same piece of paper?". That is the whole point: we compared contents, not locations.

Observations:

- Each rank is checked once and independently, so the work is O(n).
- "Same name" must mean same letters in the same order, nothing else.
- "Same points" must mean the same number, for every value from 0 to 10^6.

### Brute force

Let's first write something we are sure is correct, and as different as possible from a loop with `==`. In Python, put the pairs `(rank, name)` of each server in a set, and count the pairs the 2 sets share. Do the same with `(rank, points)`, and with `(rank, name, points)` for "both".

```
names  = | {(i, nameA[i])} ∩ {(i, nameB[i])} |
points = | {(i, ptsA[i])}  ∩ {(i, ptsB[i])}  |
both   = | {(i, nameA[i], ptsA[i])} ∩ {(i, nameB[i], ptsB[i])} |
```

This is clearly correct: a pair `(i, x)` is in both sets exactly when both servers have `x` at rank `i`. Python sets compare strings and integers by value. It costs O(n) with some extra memory, so it is a fine checker for every test.

### Optimal

A single loop:

```
sameName = samePoints = sameBoth = 0
for i from 0 to n - 1:
    nameEq = (nameA[i] has the same letters as nameB[i])
    ptsEq  = (ptsA[i] has the same value as ptsB[i])
    add 1 to sameName if nameEq, to samePoints if ptsEq, to sameBoth if both
print sameName, samePoints, sameBoth
```

Why is this correct? Every rank is visited once, and each counter goes up exactly when its condition holds, so after the loop each counter is the number of ranks where its condition holds. The only thing left to get right is "same letters" and "same value" in each language, and that is where all 3 traps live.

**Trap 1: Java `Integer ==`.** A Java programmer keeps the points in a `List<Integer>`, as the story suggests, and writes `if (ptsA.get(i) == ptsB.get(i))`. On sample 3 the answer is right. **But this gives the wrong answer!** On sample 1 it prints `3 2 1` instead of `3 3 2`. Rank 1 (120) and rank 4 (50) count as equal, but rank 3 (300 and 300) does not.

Why? A `List<Integer>` cannot hold an `int`. It holds `Integer` objects. When you add 300 to the list, Java calls `Integer.valueOf(300)`, which makes a new object. `ptsA.get(i) == ptsB.get(i)` then compares 2 references: "is this the same object?". 2 separate objects that both hold 300 are not the same object, so the answer is false. But for small values Java does something different: it keeps 1 shared object for each value from -128 to 127, called the Integer cache. `Integer.valueOf(120)` returns that shared object every time. So 2 lists that both contain 120 really do hold the same object, and `==` happens to be true. On our machine `127 == 127` printed `true` and `128 == 128` printed `false`. That is why Example 2 is built around 127 and 128.

This is the cruellest kind of bug. Every small sample passes, and the program fails only when real numbers get bigger. Even worse, the edge of the cache can be moved: with the option `-XX:AutoBoxCacheMax=1000`, our same program printed `true` for 128. So a program can pass on 1 machine and fail on another.

The fixes:

- `ptsA.get(i).equals(ptsB.get(i))` compares the values inside.
- Unbox first: `int x = ptsA.get(i);` and compare 2 `int`s with `==`. Even `(int) ptsA.get(i) == ptsB.get(i)` works, because comparing an `int` with an `Integer` unboxes the `Integer`.
- Or store the points in an `int[]` from the start.

**Trap 2: Java `String ==`.** A second Java programmer stores the points in `int[]`, so trap 1 cannot happen, and writes `if (nameA[i] == nameB[i])` for the names. **But this gives the wrong answer!** On sample 1 it prints `0 3 0`: not a single rank has the same name, according to this program.

The reason is the same as before. A `String` is an object, and `==` compares references. Every call to `nextToken()` builds a new `String` object for the token it cuts out of the line. So `asha` from server A and `asha` from server B are 2 different objects with the same letters, and `==` is false. Unlike `Integer`, this fails on every test that has at least 1 equal name, small or big.

Why do people believe `==` works for strings? Because in small test programs they write string literals. On our machine `String s = "asha", t = "asha"; s == t` printed `true`. Java keeps 1 shared object for each literal in the source code, the string pool. Strings read from input are not in the pool. The fix is `nameA[i].equals(nameB[i])`, or `Objects.equals(x, y)` if a value can be `null`. You could also call `intern()` on both strings to put them into the pool, and then `==` works, but that is slower and easy to forget on 1 side.

> **Note:** In Java, use `==` only for primitives: `int`, `long`, `char`, `boolean`, `double`. For every object, including `String`, `Integer`, `Long` and your own classes, use `equals`. And `equals` checks the type too: on our machine `Integer.valueOf(128).equals(128L)` printed `false`, because 128L is a `Long`.

**Trap 3: C++ `char*` ==.** In C++, the right code is `nameA[i] == nameB[i]` with `std::string`, because `std::string` defines `==` to compare the characters. But a programmer who learned C reads the names with `scanf("%s", ...)` into `char` arrays and writes `const char* x = nameA[i]; const char* y = nameB[i]; if (x == y)`. **But this gives the wrong answer!** On sample 1 it prints `0 3 0`, exactly like trap 2. A `char*` is an address. `x == y` asks whether the 2 names start at the same place in memory. They are 2 different rows of 2 different arrays, so they never do. The compiler gave no warning at all with `-Wall -Wextra`: comparing 2 pointers is perfectly legal C++. The fix is `strcmp(x, y) == 0`, or reading into `std::string`.

**C++.** Read the names into `vector<string>` and the points into `vector<int>`. Both `==` are now value comparisons. With fast I/O, 40000 tokens are read in a blink.

**Java.** Read with `BufferedReader` and `StringTokenizer`. Our reference keeps `List<String>` and `List<Integer>` on purpose, to show that the collections are fine as long as every comparison is `equals`.

**Python.** `==` compares the contents of strings and integers. Python's trap is the other operator: `is` compares identity. On our machine `int('256') is int('256')` printed `True` and `int('257') is int('257')` printed `False`, because CPython caches small integers too. So never use `is` for values.

**JavaScript.** Strings and numbers are primitive values, so `===` compares the contents. (A `new String("asha")` object would bring the Java trap back, but nobody needs one.)

**C.** `char` arrays with `strcmp(a, b) == 0`, and `int` points with `==`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Java: is every comparison of a `String` or an `Integer` written with `equals` (or done after unboxing to `int`)?
- C++: are the names `std::string`, or compared with `strcmp` if they are `char` arrays?
- Is rank `i` of server A compared with rank `i` of server B, not with any other rank?
- Does "both" count only the ranks where the name and the points agree together?
- Are the 3 counts printed on 1 line in the order name, points, both?

[[code-tabs]]

The C++ code keeps the names as `std::string` and the points as `int`, so plain `==` compares contents. The Java code keeps `List<String>` and `List<Integer>` and compares every pair with `equals`. The Python code uses `==`, which always compares values in Python.

## Testing / Reflection

Let's run the code on sample 1 and watch each rank being compared.

[[visual:equals-dry-run]]

Rank 1: `asha 120` against `asha 120`. Same name, same points: all 3 counts go to 1. Rank 2: `ravi 95` against `ravi 300`. Same name only: the name count is 2. Rank 3: `meera 300` against `meera 300`. Both again: the counts are 3 names, 2 points, 2 both. Rank 4: `dev 50` against `kabir 50`. Same points only: the points count becomes 3. The answer is `3 3 2`.

### How to catch it on your own machine

Each trap needs its own input. For trap 1, test equal points of 128 or more, such as Example 2: the `==` version prints `2 1 1` instead of `2 3 2`. A test where every value is below 128 cannot catch it, and our hidden tests include a whole group of such values to show that only the name check decides there. For traps 2 and 3, any test with 1 equal name works: the broken versions always count 0 names. If your Java code ever prints 0 for a count that cannot be 0, look for `==` between objects. A quick experiment also helps: add 1 line that prints `ptsA.get(0) == ptsB.get(0)` for 2 equal values of 1000. If it prints `false`, every `==` of that kind in your program is a bug waiting for a big enough number. Modern IDEs mark `==` between 2 `String`s or 2 `Integer`s with a warning; read those warnings.

**Time complexity:** O(n + total length of the names). Each rank is compared once, and comparing 2 names looks at up to 10 letters.

**Space complexity:** O(n) to keep server A while server B is read.

Interesting observations:

- **`==` means "same value" for primitives and "same object" for objects.** That is the whole Java rule, and it explains both Java traps.
- **The Integer cache makes a wrong program look right.** It hides trap 1 on every value from -128 to 127, which covers most small samples.
- **Strings read from input are never the same object.** So `==` on them is not "sometimes wrong": it is wrong on every equal pair.
- **C++ has the same idea in another shape.** A `char*` is a reference to memory; `==` on it compares addresses, just like Java `==` on objects.

How we tested it:

- The set-based brute force checked every small test.
- Samples 1 and 2 have equal points above 127, which catches trap 1. 1 edge test has exactly 127 and 128.
- Every sample has equal names, which catches traps 2 and 3.
- 1 group of tests keeps every value from 0 to 127. There, trap 1 passes and the name traps still fail, which shows that each trap needs its own test.
- Large tests have 20000 ranks, about 0.5 MB of input, with copies that agree on about 2 ranks in 3.

Common mistakes:

- `list.get(i) == list2.get(i)` on `List<Integer>` or `List<Long>`.
- `s == t` on 2 `String`s read from input.
- `x == y` on 2 `char*` or `char` arrays in C++.
- `Integer.equals(Long)`, which is always false because the types differ.
- In Python, `is` instead of `==`.

Related problems in this chapter: `lookup-without-insert` (another case where the C++ operator does more than it seems) and `epsilon-price-match` (yet another meaning of "equal", for floating point numbers).

Interview follow-ups:

- **What if a name can be missing, written as `null` in Java?** `a.equals(b)` throws `NullPointerException` when `a` is `null`. Use `Objects.equals(a, b)`, which handles `null` on either side.
- **What if the points can reach 10^18 and live in a `List<Long>`?** The same trap, the same edge. `Long.valueOf` also keeps 1 shared object for each value from -128 to 127, and unlike `Integer`, that range cannot be moved with an option. So `==` on 2 `Long` objects is right for small values and wrong for big ones. Use `equals`, or unbox both sides to `long` before comparing.
- **What if we must compare names without caring about upper and lower case?** Use `a.equalsIgnoreCase(b)` in Java; in C++ compare the 2 strings after turning both to lower case.
- **What if the 2 servers can list the same players in a different order?** Then rank-by-rank comparison is the wrong question. Count each `(name, points)` pair in a `HashMap<String, Integer>` or `map<string, int>` and compare the counts; inside the map, Java uses `equals` and `hashCode` for you.

**Revision card:** in Java, `==` on objects compares references: use `equals` for `String`, `Integer` and every other object, or unbox to `int`. `Integer ==` works only from -128 to 127 (the cache) and fails at 128. Strings read from input are never `==` to each other. In C++, `std::string ==` compares letters, but `char*` == compares addresses: use `strcmp`. In Python use `==`, never `is`.

**Compare contents, not locations: `equals` in Java for every object, `std::string` or `strcmp` in C++, and keep `==` for primitive values.**
