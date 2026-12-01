## Problem

**Each jersey number `x` goes to team `x % k`. Write a function `groupByRemainder(v, k)` that returns `k` new lists, one per team, in arrival order, and print every team, even the empty ones.**

```text
Input                 Output
7 3                   0: 12 9 15
12 7 4 9 1 8 15       1: 7 4 1
                      2: 8
```

`12 % 3`, `9 % 3` and `15 % 3` are all 0, so team 0 is `12 9 15`. `7`, `4` and `1` leave remainder 1. Only `8` leaves 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What do I print for an empty group?" is a question many people forget, and it is often where the hidden tests are.

Let's break the statement into its **key parts**:

- We get `n` jersey numbers and the number of teams `k`.
- The team of `x` is the **remainder `x % k`**. The teams are `0` to `k - 1`: that is **`k` teams**, not `k - 1`.
- Inside a team, the **arrival order** is kept.
- We print **all `k` lines**, from team 0 up. An empty team prints `r: -`.

Here is the shape of the function before any logic:

```cpp
vector<vector<long long>> groupByRemainder(const vector<long long>& v, int k) {
    vector<vector<long long>> groups(k);
    // put each x into groups[x % k]
    return groups;
}
```

The answer is a **list of lists**. The outer list has a known size, `k`. Each inner list starts empty and grows, and we cannot know its size until we have seen every student.

### Questions about the numbers

- Can a jersey number be 0? **Yes.** `0 % k` is 0, so it goes to team 0.
- Can it be negative? **No.** That matters: in C++ and Java, `-7 % 3` is `-1`, which is not a team.
- How big? **Up to 10^9.** It fits in `int`, but we use `long long` / `long` as a habit.

### Questions about k

- Can `k` be 1? **Yes.** Every remainder is 0, so everyone is in team 0.
- Can `k` be bigger than every jersey number? **Yes.** Then `x % k` is just `x`, and many teams are empty.

> **Note:** Writing down the list of remainders for a small `k` is the fastest way to count them. For `k = 3`: 0, 1, 2. Three values. The largest is `k - 1`, but the count is `k`.

### Questions about the output

- Exactly `k` lines, in team order. Values separated by single spaces.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3:   12 7 4 9 1 8 15   ->   0: 12 9 15 / 1: 7 4 1 / 2: 8
```

**Why this example?** Every team has someone, and the teams fill in a mixed order, so we can see that the order inside a team is the arrival order.

```text
k = 5:   10 3 25   ->   0: 10 25 / 1: - / 2: - / 3: 3 / 4: -
```

**Why this example?** Three of the five teams are empty, including the last one, team `k - 1`. It checks both the `-` lines and the size of the outer list.

```text
k = 1:   3 0 7 7   ->   0: 3 0 7 7
```

**Why this example?** With one team, the answer is a copy of the input. It also has a 0 and a repeat.

We will use the first example for our hand run.

Some observations:

- The team of a student depends only on `x` and `k`, not on the other students.
- Each student goes to **exactly one** team.
- The sizes of the teams add up to `n`.

### Brute force

The direct idea: for each team `r`, walk the whole input and pick the students with `x % k == r`.

```python
for r in range(k):
    picked = [str(x) for x in v if x % k == r]
    print(str(r) + ": " + (" ".join(picked) if picked else "-"))
```

It is correct, but it reads all `n` numbers `k` times. With `n = 50000` and `k = 1000`, that is fifty million checks, much more work than needed.

### Optimal

Let's walk the input once and drop each student straight into the right list. We make `k` empty lists first. Hand run on `12 7 4 9 1 8 15`, `k = 3`, from index 0:

- `i = 0`, `x = 12`. `12 % 3 = 0`. groups[0] = `12`.
- `i = 1`, `x = 7`. `7 % 3 = 1`. groups[1] = `7`.
- `i = 2`, `x = 4`. `4 % 3 = 1`. groups[1] = `7 4`.
- `i = 3`, `x = 9`. `9 % 3 = 0`. groups[0] = `12 9`.
- `i = 4`, `x = 1`. groups[1] = `7 4 1`. `i = 5`, `x = 8`. `8 % 3 = 2`. groups[2] = `8`.
- `i = 6`, `x = 15`. groups[0] = `12 9 15`.

```python
def group_by_remainder(v, k):
    groups = [[] for _ in range(k)]
    for i in range(len(v)):
        x = v[i]
        r = x % k
        groups[r].append(x)
    return groups
```

A wrong turn worth seeing: "the remainders go up to `k - 1`, so I need `k - 1` lists". In Java that is `for (int r = 0; r < k - 1; r++) groups.add(new ArrayList<>());`. On the first example only lists 0 and 1 exist, and `groups.get(2)` for `8` throws `IndexOutOfBoundsException`. **Lesson: the largest index is `k - 1`, so the size is `k`. Count the values, not the largest one.**

> **Note:** A sneaky C++ slip is a helper `void addTo(vector<vector<long long>> groups, ...)` without `&`. It pushes into a copy, the copy dies at the end of the call, and every team prints `-`. To change the caller's list, pass it by reference.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks:

- Does the outer list have `k` lists? Yes, `groups(k)` in C++, `k` calls to `add` in Java.
- Do we push into `groups[x % k]` itself, not into a copy? Yes.
- Does the print loop run `r = 0` to `k - 1`, and print `-` for an empty team? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each student, the remainder, and the team that grows.

[[visual:group-remainder-dry-run]]

### What is the time complexity?

One `%` and one push per student, plus `k` lines to print, so the time complexity is `O(n + k)`.

### What is the space complexity?

`O(n + k)`: the `k` lists hold `n` values in total.

### Interesting observations

- A list of lists is the natural shape when the groups are known but their sizes are not.
- The remainder is an index, just like a value was an index in a frequency array. Here each box holds a whole list instead of a count.
- The sizes of the lists are the frequency array of the remainders.

### Common mistakes

- Making `k - 1` lists.
- Printing only the non-empty teams.
- Passing the lists to a helper by value.
- Using `%` on negative numbers (not possible here, but it breaks the idea elsewhere).

### Edge cases our tests check

`k = 1`, `k = 1000` with one student, every value in team 0, every value in the last team, zeros, many empty teams, and 50,000 students.

### Interview follow-ups

- "What if jersey numbers could be negative?" Use `((x % k) + k) % k` to get a remainder from 0 to `k - 1`.
- "Can you do it with one flat array and no list of lists?" Yes: count each team first, then give each team its own stretch of one big array. Our C solution does exactly that.

**Reflection links a new idea to an old one: grouping by remainder is a frequency array whose boxes hold lists instead of counts.**
