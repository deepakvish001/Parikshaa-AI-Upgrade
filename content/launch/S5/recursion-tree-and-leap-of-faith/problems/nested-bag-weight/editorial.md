## Problem

**Each line is one bag written as `(w ...)`: an opening bracket, the bag's weight, the bags inside it, and a closing bracket. A bag of weight `w` at depth `d` pays `w × d`, with the outer bag at depth 1. Print the total pay of each line.**

```text
Input              Output
1                  18
(3(4)(2(1)))
```

The outer bag `3` is at depth 1 and pays 3. The bags `4` and `2` are at depth 2 and pay 8 and 4. The bag `1` inside the `2` is at depth 3 and pays 3. The total is 3 + 8 + 4 + 3 = 18.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any problem that reads a text format, ask three things: "how long can a number be?", "how deep can it nest?" and "how big can the answer get?" Each of the three is a trap in this problem.

Let's break the statement into its **key parts**:

- A line is **exactly one bag**. Inside it there can be any number of bags, and inside those more bags.
- A bag is: `(`, then the **weight**, then **zero or more inner bags**, then `)`.
- The weight is a whole number from 1 to 1000. It can have **up to 4 digits**. This is important: we cannot read it as one character.
- The outer bag is at **depth 1**, not 0.
- A bag pays **its own weight times its own depth**. Inner bags pay for themselves; a bag's weight is not added to its parent's.
- The answer can pass `2147483647`, so it needs a **64-bit** integer.
- `parseBag` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long parseBag(const string& s, int& pos, int depth) {
    // s[pos] is "(": skip it, read the weight
    // while the next character is "(": read one inner bag, one level deeper
    // skip ")", return the pay of this bag and everything inside it
}
```

We don't know every line yet. But we know the function starts at an opening bracket, reads exactly one bag, moves `pos` to just after that bag, and returns its pay.

### Questions about the input

- Can a bag have no inner bags? **Yes**, like `(1000)`. Then the pay is only `w × d`.
- Can a bag have many inner bags side by side? **Yes**, like `(2(1)(1)(1))`.
- Are there spaces? **No.** Each line is one word, so we can read it as a string.
- How long is the input? **At most `5 · 10^5` characters in total.**
- How deep can bags nest? **At most 2000.**
- Can a weight be 0 or have leading zeros? **No**: from 1 to 1000, written normally.

### Questions about the output

- How big can the pay be? Let's estimate the worst case. The heaviest way to spend `5 · 10^5` characters is a chain 2000 deep, and then as many bags `(1000)` as fit, all at depth 2000. Each `(1000)` takes 6 characters, so about 83000 bags, each paying `1000 × 2000 = 2 · 10^6`. That is about `1.7 · 10^11`, far above `2147483647`.
- What do we print for one line? **One number.**

> **Note:** The biggest weight is 1000 and the biggest depth is 2000, and both fit in an `int`. Their product, 2 million, also fits. It is the **sum** over tens of thousands of bags that does not. Always ask about the total, not only about the parts.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(1000)              1000 × 1                       ->  1000
```

**Why this example?** It is the smallest kind of bag: no inner bags, a single call. It also has the largest weight, with 4 digits, so we see right away that the weight is a number, not a character.

```text
(10(20(30))(5))     10 × 1 + 20 × 2 + 30 × 3 + 5 × 2    ->  150
```

**Why this example?** It has two-digit weights, a chain three deep, and a second branch that goes back to depth 2. After the `30` closes, the next bag `5` is at depth 2 again, not 4. The depth must come back up when a bag closes.

```text
(3(4)(2(1)))        3 × 1 + 4 × 2 + 2 × 2 + 1 × 3       ->  18
```

**Why this example?** It is the first sample. It is small enough to run by hand, and it has both kinds of inner structure: a bag with no inner bags (`4`) and a bag with an inner bag (`2`). We will use it for the hand run and the dry run.

Some observations:

- The string is a **tree** written flat. Each bag is a node; the bags directly inside it are its children. `(3(4)(2(1)))` is the tree with root 3, children 4 and 2, and 1 under 2.
- A bag's total pay = **its own pay** + **the total pay of each inner bag**. That is a recursive definition, the same shape as "leaves of a group = leaves of its parts".
- The depth of a bag is **one more than the depth of the bag around it**. So depth flows **down** (from the outer bag to the inner bags), while pay flows **up** (from the inner bags to the outer bag).

### Brute force

There is a very direct idea that needs no recursion. Walk the string from left to right and keep a counter `depth`:

- on `(`, the counter goes up by 1, and the number right after it is the weight of a bag at that depth: add `weight × depth`;
- on `)`, the counter goes down by 1.

```python
depth = 0
total = 0
i = 0
while i < len(s):
    if s[i] == "(":
        depth += 1
        i += 1
        j = i
        while s[j].isdigit():
            j += 1
        total += int(s[i:j]) * depth
        i = j
    else:
        depth -= 1
        i += 1
```

It is correct, and it is our `brute.py`. Why does it work? Because the pay of one bag needs **nothing** from the bags inside it except the depth, and the depth is just the number of brackets that are open at that point. The counter is a compressed call stack: it remembers how many bags we are inside, but not which ones.

That is also its weakness. Change the question a little: "for each bag, its pay is its weight times the number of bags **inside** it", or "print the heaviest bag counting everything it contains". Now a bag's answer depends on what its inner bags return, and a single counter is not enough. The recursive parser handles both kinds of question with the same shape. So let's learn that shape on a problem where we can check it against the simple counter.

### Optimal

Let's use the **leap of faith**. We write one function with one promise:

> `parseBag(s, pos, depth)` reads the one bag that starts at `s[pos]` (an opening bracket), at the given depth. It returns the total pay of that bag and everything inside it, and the position just after its closing bracket.

Assume the promise holds for every inner bag. Then reading one bag is easy:

1. Skip the `(` at `pos`.
2. Read the digits of the weight: `weight = weight * 10 + digit` while the character is a digit.
3. Start with `pay = weight * depth`.
4. While the next character is `(`, it is the start of an inner bag. Call `parseBag(s, pos, depth + 1)`: by our promise it reads that whole inner bag, gives its pay, and tells us where it ended. Add the pay and continue from there.
5. Now the character is `)`. Skip it and return the pay and the new position.

- **Base case:** a bag with no inner bags. The loop in step 4 runs zero times, so the function returns at once. There is no separate `if`; the base case is "the next character after the weight is `)`".
- **Recursive case:** each `(` after the weight is handed to a call one level deeper.

```python
def parse_bag(s, pos, depth):
    pos += 1
    weight = 0
    while s[pos].isdigit():
        weight = weight * 10 + (ord(s[pos]) - 48)
        pos += 1
    pay = weight * depth
    while s[pos] == "(":
        inner, pos = parse_bag(s, pos, depth + 1)
        pay += inner
    return pay, pos + 1
```

In C++ we pass `pos` by reference, so the inner call moves the caller's position directly; in Java and C, `pos` is a shared variable. In Python and JavaScript the function returns the new position together with the pay. All three are the same idea: **after an inner call, the caller must continue exactly where the inner bag ended**.

> **Note:** Notice the two directions. `depth + 1` travels **down** as an argument: an inner bag learns how deep it is from its parent. `pay` travels **up** as a return value: a parent learns how much its inner bags pay from them. Most recursive solutions have exactly this pair: what the call needs from above, and what it gives back.

#### The recursion tree for the first sample

Each node is one call of `parseBag`. It shows the bag's weight, its depth, and what the call returns.

```text
                 bag 3, depth 1
                 returns 3 + 8 + 7 = 18
                /                     \
     bag 4, depth 2              bag 2, depth 2
     returns 8                   returns 4 + 3 = 7
                                       |
                                 bag 1, depth 3
                                 returns 3
```

Four bags, four calls. The tree of calls **is** the tree of bags: the parser simply follows the brackets.

#### The stack frames, step by step

The string `(3(4)(2(1)))` has 12 characters, at indices 0 to 11:

```text
index:  0 1 2 3 4 5 6 7 8 9 10 11
char:   ( 3 ( 4 ) ( 2 ( 1 ) )  )
```

Here is the run as the call stack sees it. The indentation is the depth of the call.

```text
parseBag(pos 0, depth 1)  weight 3, pay 3; s[2] is "(", calls parseBag(pos 2, depth 2)
  parseBag(pos 2, depth 2)  weight 4, pay 8; s[4] is ")", returns (8, 5)
parseBag(depth 1)  pay 3 + 8 = 11, pos 5; s[5] is "(", calls parseBag(pos 5, depth 2)
  parseBag(pos 5, depth 2)  weight 2, pay 4; s[7] is "(", calls parseBag(pos 7, depth 3)
    parseBag(pos 7, depth 3)  weight 1, pay 3; s[9] is ")", returns (3, 10)
  parseBag(depth 2)  pay 4 + 3 = 7, pos 10; s[10] is ")", returns (7, 11)
parseBag(depth 1)  pay 11 + 7 = 18, pos 11; s[11] is ")", returns (18, 12)
```

The last call returns position 12, which is the length of the string: the parser read every character exactly once. That is a good self-check. The deepest moment has 3 frames on the stack, the nesting depth of the line.

#### The depth comes back by itself

Let's check the second example, `(10(20(30))(5))`, where a careless counter could go wrong. The call for `10` runs at depth 1. It sees `(` and calls the bag `20` at depth 2, which calls the bag `30` at depth 3. The bag `30` reads its `)` and returns 90; the bag `20` reads its `)` and returns 40 + 90 = 130. Now we are back in the frame of `10`, and in that frame `depth` is still 1. The next `(` starts the bag `5`, and the call gets `depth + 1 = 2`, exactly right.

We never wrote "depth goes down by 1 on `)`". Each frame keeps its own `depth`, and returning to a frame brings its depth back with it. The answer is 10 + 130 + 10 = 150.

> **Note:** This is the quiet gift of recursion: local variables are saved and restored for free. The brute force has to undo the depth by hand on every `)`; the parser cannot forget to, because the old value was never changed.

#### Why every character is read once

Each character belongs to exactly one bag: its own `(`, its own digits, its own `)`. The call for that bag reads those characters and nothing else; it hands every inner bag's characters to the inner call. So over the whole line, the calls together read each character once. Time = calls × work per call, where the work of a call is its own brackets and digits plus a loop step per inner bag. Added up, that is the length of the line.

#### How deep does it go, and what if it went deeper?

The stack holds one frame per open bag, so at most 2000 frames here. That is safe everywhere: C++ and C have about 8 MB of stack, enough for about `10^5` small frames; Java's default stack holds about `10^4`; Python allows 1000 by default, so the reference raises the limit with `sys.setrecursionlimit`.

If the problem allowed nesting `10^6` deep, we would need a plan. In Java, the usual fix is to run the work in a thread with a big stack: `new Thread(null, () -> solve(), "main", 1 << 27)`, then `start()` and `join()`. The fourth argument asks for `2^27` bytes, 128 MB, of stack for that thread. In Python we would set `threading.stack_size` and run in a thread too, or write it iteratively. In C++ we cannot rely on more than about `10^5` frames, so the iterative counter from the brute force would be the safe answer. Knowing the depth before writing a recursion is part of the job.

#### Wrong turns worth seeing

The first wrong turn is the starting depth:

```python
pay, end = parse_bag(s, 0, 0)    # wrong: the outer bag is at depth 1
```

Every bag then pays one level less. For the first sample it prints 3 × 0 + 4 × 1 + 2 × 1 + 1 × 2 = 8 instead of 18. **Lesson: when a recursion carries a level, check what level the first call gets, using the statement's own example.**

The second is reading the weight as one character, `weight = s[pos] - '0'`. For `(12)` it takes 1 as the weight and then treats the `2` as the closing bracket. From there the parser is out of step with the string. Every test with a weight of 10 or more breaks, which is almost every test.

The third is the type. With an `int` pay, a deep line with heavy bags passes `2147483647` and wraps around to a wrong number, often negative. The parse is right; only the sum is wrong.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the first call made with **depth 1**? Yes.
- Does the inner call get **depth + 1**? Yes.
- Is the weight read with a **loop over all its digits**? Yes.
- After each inner call, do we **continue from where it ended**? Yes: the position is returned, or passed by reference.
- Do we skip the `)` at the end? Yes, and the top call ends at the length of the line.
- Is the pay a **64-bit** number? Yes: `long long` in C++ and C, `long` in Java. Python integers never overflow, and JavaScript numbers are exact up to `2^53`, which is enough.
- Is the depth safe? At most 2000 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. The pointer moves along the string; each bag first pays for itself, then adds what its inner bags return, and closes.

[[visual:bag-dry-run]]

### What is the time complexity?

Every character is read once, so the time complexity is `O(L)` for a line of length `L`, and `O(5 · 10^5)` for the whole input.

### What is the space complexity?

The call stack holds one frame per open bag: `O(D)` with `D ≤ 2000`. The line itself takes `O(L)`.

### Interesting observations

- The string is a tree written in **preorder**: a bag's weight comes before everything inside it. That is why the parser can pay for a bag as soon as it reads the weight.
- The brute force's depth counter and the parser's call stack hold the same information here: how many bags are open. The counter is enough only because no bag needs an answer back from its inner bags.
- The parser's shape, "read my start, hand each part to a call, read my end", is the shape of every recursive descent parser, from calculators to compilers.

### Common mistakes

- Starting the outer bag at depth 0.
- Reading a one-character weight, so `10` becomes `1`.
- Keeping the pay in an `int`.
- Forgetting to continue from the inner call's end position, so the same inner bag is read again and again.
- Forgetting to skip the `)`, so the caller sees it and stops too early.

### Edge cases our tests check

A single bag `(1)`, a single bag `(1000)`, weights of 1, 2, 3 and 4 digits, many bags side by side, a chain exactly 2000 deep, 100 short lines, a line of almost `5 · 10^5` characters, and heavy lines whose pay passes `2147483647` (up to about `1.7 · 10^11`).

### Interview follow-ups

- "Print the total weight of each outer bag including its contents." Return the weight sum instead of the pay; the shape stays the same.
- "Find the deepest bag." Return the largest depth seen, or keep a running maximum.
- "Check that the line is a valid bag." Add checks in the parser: a digit after every `(`, and a `)` at the end of every bag.
- "Nesting can be `10^6` deep." Switch to the counter, or use a big-stack thread in Java as described above.

**Reflection links a new idea to an old one: matching brackets with a counter is what we did before; a recursive parser keeps one frame per open bracket instead, which costs a little stack but lets every bag hand an answer back to the bag around it.**
