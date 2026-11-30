## Problem

**For each of `t` questions, print n! modulo 1000000007, where n! = 1 · 2 · … · n and 0! = 1. There are up to 5 · 10^4 questions, and n can be as large as 10^6.**

```
Input:
4
0
1
5
10

Output:
1
1
120
3628800
```

0! is 1 by definition: there is exactly one way to seat nobody. 1! = 1, 5! = 1 · 2 · 3 · 4 · 5 = 120 and 10! = 3628800. All four are smaller than 1000000007, so the modulo changes nothing yet.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first. Three different limits hide in this short statement: time, stack and number size.

> **Note:** In an interview, a problem with many questions about the same kind of value is asking: "can you compute everything once and then answer each question in O(1)?" Say that idea out loud early.

Break the statement into parts:

- **n!.** The number of ways to put n different guests on n chairs in a row. The first chair has n choices, the second n − 1, and so on, so n! = n · (n − 1) · … · 1.
- **0! = 1.** An empty row can be arranged in exactly one way: leave it empty.
- **Modulo 10^9 + 7.** We print the remainder after dividing by 1000000007, a prime number. The real n! is far too big to print.
- **Many questions.** Each line of input is a separate question, and the same n can come twice.

The shape of the solution, before we know it:

```
answer(n) -> n! mod 1000000007,  for t values of n
```

### Questions about the input

- How many questions? **From 1 to 5 · 10^4.**
- How large is `n`? **From 0 to 10^6.**
- Can `n` be 0? **Yes.** The answer is 1.
- Are the questions sorted? **No.** They come in any order, with repeats.
- Is the time limit for each question or for the whole input? **For the whole input.** 1 second covers all questions together, so the total work is what counts.

### Questions about the output

- How big is the real n!? For n = 10^6 it has 5565709 digits. Even 21! = 51090942171709440000 is already bigger than 2^64. So we must work modulo 10^9 + 7 the whole time.
- Can the answer be 0? **No.** 10^9 + 7 is a prime larger than every n, so it never divides 1 · 2 · … · n.

Now we know the three dangers: many big questions (time), a long chain of steps (stack), and huge numbers (overflow). Let's find the solution.

## Coming Up With The Solution

Let's work out a few factorials by hand.

**Example 1:** `n = 0` → 1.

**Why this example?** It is the base case. A loop that starts the product at 0, or a formula that returns n for n ≤ 1, fails here.

**Example 2:** `n = 5` → 1 · 2 · 3 · 4 · 5 = 120.

**Why this example?** It shows the pattern: 5! = 4! · 5 = 24 · 5. Each factorial is the previous one times n.

**Example 3:** `n = 13` → 13! = 6227020800, and 6227020800 mod 1000000007 = 227020758.

**Why this example?** 12! = 479001600 still fits in a 32-bit `int`, but 12! · 13 does not. It is the first place where the modulo really changes the number, and the first place where an `int` multiplication breaks.

**Example 4:** `n = 21` → 21! = 51090942171709440000, which is bigger than 2^64 = 18446744073709551616.

**Why this example?** Even an unsigned 64-bit number can't hold 21!. A program that multiplies everything first and takes the mod at the end is wrong from here on.

**Example 5:** `n = 10^6`, asked 5 · 10^4 times.

**Why this example?** It is the largest work. It decides whether we may compute each answer from scratch.

Observations:

- fact[n] = fact[n − 1] · n. Each factorial needs only the one before it.
- The modulo can be taken after every multiplication: (a · b) mod p = ((a mod p) · b) mod p. So every value we keep is below 10^9 + 7.
- All questions share the same chain 0!, 1!, 2!, …. A question about 500000 and a question about 10^6 walk the same first 500000 steps.

### Brute force

For each question, start at 1 and multiply by 2, 3, …, n, taking the mod each time:

```
for each question n:
    f = 1
    for i from 2 to n:
        f = f * i mod 1000000007
    print f
```

This is clearly correct. Let's count the steps. One question with n = 10^6 takes about 10^6 multiplications, which is fine. But there can be 5 · 10^4 such questions. That is 5 · 10^4 · 10^6 = 5 · 10^10 multiplications, each with a modulo. At around 10^9 simple steps per second, that is close to a minute in C++. The limit is 1 second.

> **Note:** "O(n) per question" sounds cheap until you multiply by the number of questions. Always write the total: O(t · n) = 5 · 10^10 here.

The brute force does the same work again and again. The question about 10^6 recomputes 999999!, which the previous question had already computed. We should keep those values.

### A tempting shortcut: recursion

The definition reads like a recursive function:

```
fact(n):
    if n == 0: return 1
    return n * fact(n - 1) mod 1000000007
```

It is short and it matches the maths. With a memo table it would even reuse work between questions. It passes Examples 1, 2 and 3. **But this gives the wrong answer!** Not a wrong number, but a crash. To compute fact(10^6), the call fact(10^6) waits for fact(999999), which waits for fact(999998), and so on. At the bottom, 10^6 calls are alive at the same time, and each one holds a stack frame.

- Python stops at about 1000 nested calls with `RecursionError`. That is a Runtime Error already at n = 1000.
- In C++, each frame takes some tens of bytes. 10^6 frames need tens of MB, and the stack is often 8 MB. The program crashes.
- In Java the stack size depends on the judge, so it may or may not survive. You can't count on it.

Picture the stack at the deepest moment:

```
fact(1000000)    waiting for fact(999999)
fact(999999)     waiting for fact(999998)
...
fact(1)          waiting for fact(0)
fact(0)          returns 1
```

Every line is a frame that still holds its own `n` and the place to return to. Only when fact(0) returns can the frames finish, one by one, from the bottom up. The multiplications are cheap; it is the waiting that costs memory.

> **Note:** A memo table saves time, not stack. Even with memoization, the first call to fact(10^6) still nests 10^6 calls deep, because nothing below it is in the table yet.

### Optimal

Combine the two good ideas: build the chain once, and build it with a loop.

```
top = the largest n among the questions
fact[0] = 1
for i from 1 to top:
    fact[i] = fact[i - 1] * i mod 1000000007
for each question n:
    print fact[n]
```

Why may we take the mod early? A small check makes it believable. Take p = 5, a = 7 and b = 8. Directly, 7 · 8 = 56, and 56 mod 5 = 1. Taking the mod first, 7 mod 5 = 2, then 2 · 8 = 16, and 16 mod 5 = 1. The same remainder. In general a = 5k + 2 for some whole number k, so a · b = 5kb + 2b, and the part 5kb is a multiple of 5, which the final mod removes anyway.

Why is the table correct? By induction on i. fact[0] = 1 = 0!. If fact[i − 1] is (i − 1)! mod p, then fact[i − 1] · i mod p is (i − 1)! · i mod p = i! mod p, because taking the mod before a multiplication does not change the remainder after it.

How fast is it? The loop makes `top` steps, at most 10^6. Each question is then one array lookup. So the total is O(top + t), about 10^6 + 5 · 10^4 steps. That is about 50000 times less work than the brute force on the largest tests.

How much memory? The table has up to 10^6 + 1 values. As `long long` / `long` that is 8 MB, and as `int` it would be 4 MB. Both are far below 256 MB. But notice where the table lives. In C++ the reference uses a `vector`, which keeps its values on the heap. If you wrote `long long fact[1000001];` inside `main`, those 8 MB would go on the stack, and with an 8 MB stack the program crashes before it reads any input. A global array, a `vector`, or `new` in Java are all safe.

Now the overflow trap, which is easy to miss because the values are "small". Every fact[i] is below 10^9 + 7, so it fits in an `int`. It is tempting to make the table `int` and write `fact[i] = fact[i - 1] * i % MOD`. **But this gives the wrong answer!** The product is computed before the `%`, and with two `int` values it is computed in 32 bits. At i = 13, fact[12] = 479001600 and the product 479001600 · 13 = 6227020800 is above 2^31 − 1. In Java it wraps to 1932053504, so the program prints 932053497 instead of 227020758. In C++ signed overflow is not even defined, so anything can happen.

How big can the product get? fact[i − 1] is at most 10^9 + 6 and i is at most 10^6, so the product is at most about 10^15. That fits easily in a signed 64-bit type, whose limit is about 9.2 · 10^18. So the rule is: **the product of two values below 10^9 + 7 must be computed in 64 bits**, even when both values fit in 32 bits. In C++, make one factor `long long` (the table, or `1LL * fact[i - 1] * i`). In Java, use `long`.

The other overflow trap is taking the mod too late. If you multiply in `unsigned long long` and take the mod only when you print, 21! has already wrapped around 2^64. For n = 21 the program prints 908159300 instead of 72847302. Take the mod at every step, so the numbers never grow.

Why is the modulus 10^9 + 7 so popular? It is a prime, which matters for division later (see the follow-ups). It is below 2^30, so any value below it fits in an `int`, and even the sum of two such values fits in an `int`. And the product of two such values is below about 10^18, so it fits in a signed 64-bit type. In other words, it is the largest convenient prime for which "store in 32 bits, multiply in 64 bits" always works.

> **Note:** For any "answer modulo 10^9 + 7" problem: keep every stored value below the modulus, and do every multiplication in 64-bit. Those two habits prevent almost all overflow bugs.

**What about Python?** Python integers never overflow, so you could compute the real n! and take the mod at the end. But the real 10^6! has 5565709 digits, and multiplying such huge numbers is slow: even `math.factorial(10**6)` takes a long time and a lot of memory. Taking the mod at every step keeps every number below 10^9 + 7, so each step is fast.

**Can we avoid storing the table?** Yes, if we may answer the questions in a different order. Sort the questions by n, walk i from 1 to the largest n once, and record the answer whenever i reaches a question's n. Then print the answers in the original order. This needs only O(t) extra memory for the questions, not O(top) for the table. Here the table is only 8 MB, so the simple version is better, but the idea of "sort the queries and sweep" is worth remembering for later problems.

## Writing The Solution

Sanity checks first:

- Is fact[0] = 1, so that n = 0 prints 1?
- Is the table built **once**, before the questions are answered?
- Is the multiplication done in 64 bits (`long long`, `long`, or `1LL *`)?
- Is the mod taken **inside** the loop, at every step?
- Is there no recursion?
- Is the table on the heap or global, not a large local array?
- Is the input read fast and the output built in one string? There can be 5 · 10^4 lines.
- In JavaScript, fact[i − 1] · i stays below about 10^15, which is less than 2^53, so plain `Number` multiplication is still exact. A larger modulus would need `BigInt`.

[[code-tabs]]

The C++ and Java code is the same line by line: read all questions, find the largest n, build the table, answer. The C reference simply builds the whole table up to 10^6 in a global array, which also works: 10^6 steps take only a few milliseconds.

> **Note:** Building the table up to the largest n asked, not always up to 10^6, is a small saving. Building it up to 10^6 every time is also fine here. What matters is building it once.

## Testing / Reflection

Let's run the code on a small input, `3` questions `0`, `3` and `5`, and watch the table grow and the answers come out.

[[visual:factorial-table-dry-run]]

The loop runs up to 5, the largest question, and fills 1, 2, 6, 24, 120. Notice that it never looks at the questions while it builds; the table does not care which values will be asked. Then each question is just a lookup: fact[0] = 1, fact[3] = 6, fact[5] = 120.

**Time complexity:** O(top + t), at most about 10^6 + 5 · 10^4 steps.

**Space complexity:** O(top) for the table, at most 8 MB, on the heap. O(1) stack.

Let's compare the three ideas on the largest tests:

```
                         steps                stack
recompute per question   5 * 10^10 (TLE)      O(1)
recursion                10^6                 10^6 frames (crash)
table with a loop        about 10^6           O(1)
```

Interesting observations:

- **The same chain, computed once.** Every question reuses the work of every smaller question. This "precompute, then answer in O(1)" pattern appears again and again.
- **Recursion is a choice of memory, not only of style.** The recursive and the iterative factorial do the same multiplications, but one keeps 10^6 frames and the other keeps none.
- **Small values can still overflow.** Both factors fit in an `int`, but their product does not. Always size the product, not only the inputs.

How we tested it:

- The brute force recomputed every answer from scratch on the small and medium tests.
- n = 12, 13 and 14 catch 32-bit products. n = 20 and 21 catch taking the mod too late.
- n = 1000 and larger catch Python recursion.
- 5 · 10^4 questions with n near 10^6 catch recomputing for each question.

Common mistakes:

- Recomputing n! for every question.
- Writing the factorial as recursion.
- Multiplying two `int` values below 10^9 + 7 without going to 64 bits.
- Taking the mod only at the end.
- Putting a 10^6-element table in a local array.

Related problems in this chapter: `iterative-total` (another running value built step by step, where recursion crashes the same way) and `halving-call-tree` (a recursion that is safe for the stack because it is shallow).

Interview follow-ups:

- **Binomial coefficients.** C(n, k) = n! / (k! · (n − k)!). Modulo a prime we can't divide directly, but we can multiply by inverses. Build `fact` as here, and also `inv_fact`, where inv_fact[top] = fact[top]^(p − 2) mod p by Fermat's little theorem, and inv_fact[i − 1] = inv_fact[i] · i mod p going down. Then C(n, k) = fact[n] · inv_fact[k] · inv_fact[n − k] mod p, in O(1) per question.
- **What if n could be 10^18?** Then no table or loop can reach it. For n ≥ p the answer is 0, since p itself is one of the factors. For n below p but huge, it needs much deeper maths, beyond this chapter.
- **What if the questions came one at a time, and each answer had to be printed before the next question is read?** The table still works: build it up to 10^6 before reading any question. That costs about 10^6 steps once, which is nothing, and every question is then a lookup.
- **Can Java keep the recursion by asking for a bigger stack?** Some people run the recursive code in a new `Thread` created with a large stack size. It can pass, but it depends on the judge, and it makes simple code complicated. The loop is shorter than that trick.
- **What if the modulus were about 10^18?** Then the product of two values needs about 120 bits. Use `__int128` in C++, `Math.multiplyHigh` or `BigInteger` in Java, or plain integers in Python.
- **Double factorials, n!! = n · (n − 2) · (n − 4) · …?** Same idea, one step further back: dfact[i] = dfact[i − 2] · i, with dfact[0] = dfact[1] = 1.

**Revision card:** fact[0] = 1, fact[i] = fact[i − 1] · i mod 10^9 + 7 in a loop, once; answer each n by lookup; the product needs 64 bits; no recursion; the table on the heap.

**When many questions share the same chain of steps, walk the chain once, with a loop, and keep what you find.**
