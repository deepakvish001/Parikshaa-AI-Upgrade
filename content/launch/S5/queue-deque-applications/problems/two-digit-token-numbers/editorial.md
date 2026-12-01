## Problem

**Numbers may use only two given digits. List them in increasing order and answer: what is the `k`-th one? Use a queue.**

```text
Input    Output
7 3 4    3
1        7
2        33
3        73
5
```

With digits 3 and 7 the list is `3, 7, 33, 37, 73, 77, 333, …`. The digits come as `7 3`: the bigger one first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask: "are the digits sorted?" and "how big can the answer get?" The input gives the digits in any order, and the answer can have 16 digits. Both questions hide a trap.

Let's break the statement into its **key parts**:

- A token uses **only** the two digits, each as often as needed.
- We need tokens in **increasing order** and the **`k`-th** one, counting from 1.
- The digits are **between 1 and 9**: no 0, so there is no problem with leading zeros.
- The digits come in **any order**.
- `k` goes up to `100000`, and the answer can have **16 digits**.
- The statement asks for a **queue**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
// a < b: the two digits. Returns the m smallest tokens, in increasing order.
vector<long long> buildTokens(int a, int b, int m);
```

We don't know every line yet. But we know we can build the list once, up to the largest `k` asked, and then answer every question by reading the list.

### Questions about the input

- Can `d1` be bigger than `d2`? **Yes.** We sort them first.
- Can two questions be the same? **Yes.** We just read the list twice.
- How many questions? **Up to `40000`**, each with `k` up to `100000`.

### Questions about the order

- Is `37` before `73`? **Yes.** Both have two digits, and `37 < 73`.
- Is `77` before `333`? **Yes.** Every 2-digit token is smaller than every 3-digit token, because the digits are at least 1.
- Is the order the same as sorting the tokens as strings? **No.** As strings, `333` would come before `37`. We need numeric order: shorter first, then by digits.

### Questions about the output

- How many digits can an answer have? **16** for `k = 100000`. It does not fit in an `int`; it fits in a `long long` / `long`.
- Is the first token a one-digit number? **Yes**, the smaller digit.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
digits 1 2:  1, 2, 11, 12, 21, 22, 111, 112, ...
```

**Why this example?** It shows the shape of the list: 2 numbers of one digit, then 4 of two digits, then 8 of three digits. In general there are `2^L` tokens with `L` digits.

```text
digits 4 2:  2, 4, 22, 24, 42, 44, ...
```

**Why this example?** The digits are given bigger first. The list still starts with 2: we must sort the digits.

```text
digits 8 9:  the 1022-nd is 999999999, the 1023-rd is 8888888888
```

**Why this example?** The tokens with at most 9 digits number `2 + 4 + … + 512 = 1022`. The 1023-rd token has 10 digits, and `8888888888` is bigger than `2147483647`, the largest `int`. Only about a thousand tokens in, an `int` already breaks.

We will use the first sample for the hand run: it has the digits in reverse order and both one-digit and two-digit answers.

Some observations:

- Every token of `L + 1` digits is a token of `L` digits with one more digit at the end: `x` gives `x · 10 + a` and `x · 10 + b`.
- So the tokens form a **tree**: the root's children are `a` and `b`, and each token `x` has two children.
- A shorter token is always smaller than a longer one. And among tokens of the same length, comparing numbers is the same as comparing them digit by digit from the left.

### How many tokens of each length?

It helps to count before building anything:

```text
digits  tokens of that length   tokens so far   last token number of that length
1       2                       2               2
2       4                       6               6
3       8                       14              14
10      1024                    2046            2046
16      65536                   131070          131070
```

The token number `k` has `L` digits exactly when `2^L - 2 < k ≤ 2^(L+1) - 2`. This table tells us three things before we write code: the list we build has at most `100000` entries, the longest answer has 16 digits, and an `int` breaks somewhere around the 10-digit tokens.

### Brute force

The first idea is to count up `1, 2, 3, …` and keep the numbers whose digits are all allowed. That is far too slow: the 100000-th token with digits 8 and 9 is about `9.9 · 10^15`, so we would test about `10^16` numbers.

A better brute force writes down **all** tokens of 1 to 16 digits directly, then sorts them:

```python
allnums = []
for length in range(1, 17):
    for digits in product((d1, d2), repeat=length):
        allnums.append(int("".join(digits)))
allnums.sort()
```

That is `2 + 4 + … + 65536 = 131070` numbers, more than the largest `k`. It is correct and fast enough. But it builds many more numbers than needed when `k` is small, it needs a sort, and it does not use the structure we just found. The queue does the same work in order, with no sort at all.

### Optimal

Let's walk the tree **level by level**, the smaller child first. A queue does exactly that:

1. Sort the digits: `a < b`.
2. Start with the queue `[a, b]`.
3. Repeat until we have `m` tokens: pop the front `x`, record it as the next token, and push `x · 10 + a` and then `x · 10 + b` at the back.

```python
def build_tokens(a, b, m):
    q = deque([a, b])
    tokens = []
    while len(tokens) < m:
        x = q.popleft()
        tokens.append(x)
        q.append(x * 10 + a)
        q.append(x * 10 + b)
    return tokens
```

Let's run it by hand on the first sample: digits `7 3` are sorted to `a = 3`, `b = 7`, and the largest `k` is 5, so `m = 5`.

```text
pop   token #   push              queue after
3     1         33, 37            [7, 33, 37]
7     2         73, 77            [33, 37, 73, 77]
33    3         333, 337          [37, 73, 77, 333, 337]
37    4         373, 377          [73, 77, 333, 337, 373, 377]
73    5         733, 737          [77, 333, 337, 373, 377, 733, 737]
answers: k=1 -> 3, k=2 -> 7, k=3 -> 33, k=5 -> 73
```

Look at the queue after the second pop: `[33, 37, 73, 77]`, all four 2-digit tokens, already in increasing order. And the 3-digit tokens are added behind them. The queue never lets a longer token jump ahead of a shorter one.

**Why does the queue give increasing order?** Two facts, proved together, level by level:

- All tokens of length `L` leave the queue before any token of length `L + 1`. The tokens of length `L + 1` are pushed only when tokens of length `L` are popped, so they are always behind them.
- The tokens of one length leave in increasing order. Suppose the tokens of length `L` leave in increasing order `x1 < x2 < …`. Their children are pushed in the order `x1·10 + a, x1·10 + b, x2·10 + a, x2·10 + b, …`. Each child of `x1` is smaller than each child of `x2` (the first `L` digits decide), and `x·10 + a < x·10 + b` because `a < b`. So the next length also leaves in increasing order.

Both facts start true at length 1 (`a`, then `b`), so they hold for every length.

> **Note:** This is breadth-first order. A queue visits a tree level by level; a stack would go deep first. You will meet the same idea in graphs, where the queue finds the nearest places first. Here "nearest" means "fewest digits".

Now the second sample, which is about size. With digits 8 and 9, the tokens of 1 to 9 digits are `2 + 4 + … + 512 = 1022` numbers, and the largest of them is `999999999`. So `k = 1022` gives `999999999`. The next token starts the 10-digit level, and the smallest 10-digit token is ten eights: `8888888888`. The 100000-th token is deep in the 16-digit level. Our loop does not care about any of this: it pops and pushes `100000` times, and the numbers come out right because the order is built into the queue.

A wrong turn worth seeing: use a stack instead of a queue.

```cpp
stack<long long> st;     // wrong here: deepest first
st.push(b); st.push(a);
// pop x, record it, push x*10 + b, then x*10 + a
```

It gives `3, 33, 333, 3333, …`: it keeps going deeper along the smallest digit and never comes back to 7. The second token comes out as 33, not 7. **Lesson: the container decides the order. A queue gives "all short ones first"; a stack gives "one long chain first".**

Why does the stack fail so badly? A stack always works on the item it pushed last. After popping 3 it pushes 37 and 33, and pops 33 at once; after 33 it pushes 337 and 333, and pops 333; and so on. The chain of threes never ends, so 7 never gets a turn. A queue does the opposite: the item pushed last waits behind everything pushed before it, so 7, which was pushed at the very start, comes out second.

A second wrong turn: not sorting the digits. With `7 3` used as given, the queue starts `[7, 3]` and hands out 7 first. Every level comes out in the wrong order.

A third: keeping the numbers in `int`. With digits 8 and 9, the 1023-rd token `8888888888` does not fit, and `x * 10 + a` wraps to a negative number. The bug hides well: every test with small `k` passes, and the first wrong answer appears only after about a thousand tokens. That is why our tests ask for `k` right around 1023 for the digits 8 and 9.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the digits sorted before the queue starts? Yes: `a = min`, `b = max`.
- Do we push the child with `a` **before** the child with `b`? Yes.
- Do we build the list only once, up to the largest `k`? Yes, then every question is a lookup.
- Is the value 64-bit? Yes. In JavaScript the tokens are strings, and "append a digit" is string concatenation: the order of the queue is the same, and nothing overflows.
- Is `k` 1-based? Yes: the answer is `tokens[k - 1]`.

In C the queue is an array with a `head` index. Each pop pushes two numbers, so `2m + 2` cells are always enough, and no ring is needed.

A note on the JavaScript version: its tokens are strings, and the queue stores strings too. `"37" + 3` is `"373"`, the same as `37 · 10 + 3` written out. Because the queue order does not depend on how the numbers are stored, the strings come out in exactly the same order as the numbers would. Printing a string prints all 16 digits exactly, while a JavaScript number above `2^53` would lose its last digits.

In Java, the queue is an `ArrayDeque<Long>`. Boxing each number as a `Long` costs a little, but with `200000` pushes it is fast enough. A plain `long[]` array with a `head` index, as in C, would be even faster.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the order.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pop hands out the next token and sends its two children to the back, so all 2-digit tokens come out before any 3-digit one.

[[visual:token-queue-dry-run]]

### What is the time complexity?

Building `K` tokens, where `K` is the largest `k`, takes `K` pops and `2K` pushes: `O(K)`. Each question is then `O(1)`. The time complexity is `O(K + t)`, about `100000 + 40000` steps for the largest test.

### What is the space complexity?

The list of tokens has `K` numbers, and the queue holds at most about `K + 2` numbers waiting: `O(K)`.

### Interesting observations

- The queue holds about as many numbers as have already been handed out. That is the price of breadth-first order: the whole next level waits in the queue.
- There is a neat shortcut: write `k + 1` in binary, drop the leading 1, and replace 0 by `a` and 1 by `b`. For `k = 5`, `k + 1 = 110` in binary, dropping the 1 gives `10`, which becomes `73`. It works because the queue order is exactly counting in binary, level by level. The queue is the way to **find** this pattern.
- The number of tokens with at most `L` digits is `2^(L+1) - 2`. That is how we know the 100000-th token has 16 digits: `2^16 - 2 = 65534 < 100000 ≤ 2^17 - 2`.
- The queue never holds a number twice. Every token has exactly one parent (the token without its last digit), so it is pushed exactly once. In graphs this is not true, and a "visited" mark is needed; here the tree shape makes it unnecessary.
- If a digit could be 0, the tree would have a problem at the root: `0` and `00` are not real tokens. Our digits are 1 to 9, so every node is a real number.

### Where this shows up for real

Listing things "shortest first, then in order" appears in many places. A spell checker that tries all words one edit away before words two edits away, a puzzle solver that tries all one-move positions before two-move positions, and a network that sends a message to all neighbours before their neighbours all use a queue in the same way. Each time, the queue guarantees that nothing at distance `L + 1` is handled before everything at distance `L`. In this problem the distance is the number of digits.

### How to test your own code

Before you submit, try these small cases by hand:

- Digits `2 1`, `k = 1, 2, 3`: must print `1, 2, 11`.
- Digits `4 2`, `k = 3, 4, 5, 6`: must print `22, 24, 42, 44`.
- Digits `8 9`, `k = 1023`: must print `8888888888`, not a negative number.
- Digits `6 7`, `k = 65535`: must print a 16-digit number made of sixes, `6666666666666666`.

### The queue is a sorted list, built for free

Compare the queue with the brute force once more. The brute force makes all `131070` tokens and then sorts them, which costs about `131070 · 17` comparisons. The queue makes only the tokens it needs, and they come out already sorted. It never compares two tokens at all. The order comes from **how** the tokens are made: shorter before longer, and the smaller digit before the bigger one. This is a common pattern: if you can generate items in the right order, you never need to sort them.

### Common mistakes

- Not sorting the two digits.
- Pushing the bigger digit's child first.
- Using a stack (depth-first) instead of a queue (breadth-first).
- An `int` for the numbers.
- Building the list again for every question: `40000 · 100000` steps, far too many.
- Reading `tokens[k]` instead of `tokens[k - 1]`: the questions count from 1, the list from 0.

### Edge cases our tests check

`k = 1`, the digits in both orders, the last token of one length and the first of the next (at 2, 3, 10 and 16 digits), repeated questions, the largest `k = 100000`, and `40000` questions.

### Interview follow-ups

- "Three digits instead of two." Push three children per pop, in increasing digit order. The level sizes become `3^L`.
- "Answer `k` up to `10^18`." The list would be far too long, so use the binary shortcut from the observations: it needs only about 60 steps per question, and the answer, about 60 digits long, is printed as a string. The queue is still the best way to discover and check that shortcut on small `k`.
- "Print the binary numbers from 1 to `n`." Same queue with the digits 0 and 1, starting from just `1`.
- "Only tokens divisible by 3." Keep the queue, but record a popped number only when it qualifies; every number is still pushed so that its children appear.

**Reflection: a queue hands things out level by level. Here the levels are the number of digits, and inside a level the order of pushing (smaller digit first) keeps the numbers sorted, so the queue lists the tokens in increasing order with no sort at all.**
