## Problem

**A formula makes `n` values: `a_1 = (A · s + C) mod (10^9 + 1)` and `a_i = (A · a_(i−1) + C) mod (10^9 + 1)`. Print the sum of `a_i · a_(n+1−i)` for `i` from 1 to `n`, modulo 10^9 + 7, with a memory limit of 64 MB.**

```
Input:
5 7 3 2

Output:
227477
```

The formula gives 23, 71, 215, 647 and 1943: for example 3 · 7 + 2 = 23 and 3 · 23 + 2 = 71. Stall 1 faces stall 5, stall 2 faces stall 4, and stall 3 faces itself. So the sum is 23 · 1943 + 71 · 647 + 215 · 215 + 647 · 71 + 1943 · 23 = 227477.

## Understand The Problem

Let's not jump to code. The arithmetic here is simple. The real question is hidden in the last sentence of the statement: the memory limit. Let's read slowly and ask questions first.

> **Note:** A memory limit is part of the problem, just like a time limit. When a statement mentions it on purpose, it is telling you that the obvious data structure may not fit. Work out the bytes before you write code.

Break the statement into parts:

- **The input is tiny, the data is not.** We read only 4 numbers, but the program itself makes `n` values, up to 5 · 10^6 of them.
- **Each value depends on the one before it.** To know `a_i` we must first compute `a_(i−1)`. There is no way to jump to `a_n` directly with what we know.
- **Stall `i` is paired with stall `n + 1 − i`.** The first with the last, the second with the second-last, and so on.
- **The sum runs over all `n` stalls.** So each pair of facing stalls is counted 2 times: once from each side. The middle stall of an odd `n` is counted once.
- **The answer is taken mod 10^9 + 7.**

The shape of the solution, before we know it:

```
make a_1 .. a_n with the formula and keep them
sum a_i * a_(n+1-i) mod 10^9 + 7
print it
```

### Questions about the input

- How large is `n`? **Up to 5 · 10^6.**
- How large is a value? **From 0 to 10^9,** because of the `mod (10^9 + 1)`. That fits in a 32-bit `int`, whose limit is 2147483647.
- How large is `A · x + C` inside the formula? **Up to 10^6 · 10^9 + 10^9, about 10^15.** That does not fit in an `int`. The formula must be computed in 64 bits.
- Can we avoid storing the values? **Not easily.** Stall 1 needs `a_n`, and `a_n` is made last. When we finally have `a_n`, we need `a_1` again. So we keep the values.

### Questions about the output

- How large is 1 prize? **Up to 10^9 · 10^9 = 10^18.** A signed 64-bit integer goes up to 2^63 − 1, about 9.22 · 10^18, so 1 prize fits.
- How large is the sum before the mod? **Up to 5 · 10^6 · 10^18 = 5 · 10^24.** That fits in no fixed-size type. So we must take the mod as we go.

Now we know the task, and the 2 dangers: memory and overflow. Let's find the solution.

## Coming Up With The Solution

Let's try a few small cases by hand.

**Example 1:** `5 7 3 2` → values 23, 71, 215, 647, 1943 → 227477.

**Why this example?** It is small enough to check every step by hand, and `n` is odd, so it has a middle stall.

**Example 2:** `10 1000000000 1 0` → every value is 10^9 → 490.

**Why this example?** With A = 1 and C = 0 the formula keeps giving s again, so all 10 values are 10^9. Every prize is 10^18, as large as a prize can be. It shows how fast the sum leaves 64 bits.

**Example 3:** `8 46341 1 0` → every value is 46341.

**Why this example?** 46341 · 46341 = 2147488281, which is just past 2^31 − 1 = 2147483647. It is the smallest square that does not fit in a 32-bit `int`. With 46340 the square is 2147395600, which still fits.

**Example 4:** `1 1000000000 1 0` → 49.

**Why this example?** With 1 stall, the stall faces itself, and the sum is 1 square. 10^18 mod (10^9 + 7) is 49, because 10^9 ≡ −7 and (−7) · (−7) = 49.

Let's walk Example 1 in full. With A = 3 and C = 2:

- a_1 = 3 · 7 + 2 = 23.
- a_2 = 3 · 23 + 2 = 71.
- a_3 = 3 · 71 + 2 = 215.
- a_4 = 3 · 215 + 2 = 647.
- a_5 = 3 · 647 + 2 = 1943.

None of these pass 10^9 + 1, so the mod changes nothing yet. Now the prizes. Stalls 1 and 5 give 23 · 1943 = 44689, and that prize appears 2 times, once for stall 1 and once for stall 5. Stalls 2 and 4 give 71 · 647 = 45937, also 2 times. Stall 3 gives 215 · 215 = 46225, 1 time. The sum is 2 · 44689 + 2 · 45937 + 46225 = 89378 + 91874 + 46225 = 227477.

Observations:

- Facing stalls give the same product, so we can walk only the first half: `i` from the front, `j` from the back, add 2 · a_i · a_j, and add the middle square once when `n` is odd.
- We must keep all the values, or at least half of them. This is where the memory goes.
- Every multiplication must be done in 64 bits, and the sum must be reduced mod 10^9 + 7 at every step.

Here is the tempting wrong turn. "1 prize fits in a `long`, so let's add them all in a `long` and take the mod once at the end." It saves a mod per step. **But this gives the wrong answer!** Take Example 2. Each prize is 10^18, and 10 of them make 10^19. A `long` ends at 2^63 − 1 ≈ 9.22 · 10^18, so the sum passes it on the 10th prize. Java and C++ do not stop: the sum wraps around to a negative number, and the final `% P` of a negative number is negative too. The program prints garbage instead of 490. The fix is to reduce each prize mod P before adding it, and to reduce the sum after each addition. Then the sum always stays below 3 · (10^9 + 7), far from the limit.

### Brute force

The plain way keeps the values in the language's everyday list: a Python `list`, or a Java `ArrayList<Integer>`, and adds the products:

```
a = empty list
x = s
repeat n times:
    x = (A * x + C) mod (10^9 + 1)
    append x to a
answer = sum of a[i] * a[n-1-i] for all i, mod 10^9 + 7
```

This is plainly correct, and its time is fine: O(n), about 10^7 simple steps. The problem is the memory. Let's count the bytes.

In Java, an `ArrayList<Integer>` can't hold `int` values. It holds references to `Integer` objects. Each `add(x)` boxes the value: it makes a new `Integer` object on the heap. The `Integer` cache only covers −128 to 127, and our values go up to 10^9, so almost every value gets its own box.

- 1 `Integer` object: a 12-byte header plus a 4-byte `int`, so 16 bytes.
- 1 reference to it in the list: 4 bytes (on a heap this small, Java uses 4-byte references).
- The list grows by 1.5 times when it is full, so up to a third of its slots are empty spare room.

For 5 · 10^6 values that is 80 MB of boxes, plus 20 MB to 30 MB of references. More than 100 MB in all, while the limit is 64 MB. The program dies with `OutOfMemoryError`: a memory limit verdict. A Python list is even worse: each Python `int` object takes 28 bytes and each list slot 8 bytes.

> **Note:** Boxing is invisible in the code. `list.add(x)` looks as cheap as `a[i] = x`, but it creates an object every time. For 10^5 values nobody notices. For 5 · 10^6 values the boxes cost 5 times the memory of the numbers inside them.

### Optimal

The idea is the same as the brute force. Only the storage changes: we keep the values as plain 4-byte integers, side by side, with no objects. Every value is at most 10^9, so 4 bytes are enough, and 5 · 10^6 values take 20 MB. Here is the memory budget for 5 · 10^6 values:

- `int[]` in Java, `vector<int>` in C++: 4 bytes per value, **20 MB**.
- `long[]`, `vector<long long>`: 8 bytes per value, 40 MB.
- `ArrayList<Integer>`: about 20 bytes per value, plus spare room, **over 100 MB**.

**The C++ template.** The C++ reference makes the storage type a template parameter:

```cpp
template <typename Store>
long long pairSum(int n, long long s, long long A, long long C) {
    vector<Store> a(n);           // n * sizeof(Store) bytes
    long long x = s;
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % M;
        a[i] = (Store)x;
    }
    long long total = 0;
    for (int i = 0, j = n - 1; i < j; i++, j--)
        total = (total + 2 * ((long long)a[i] * a[j] % P)) % P;
    if (n % 2 == 1) {
        long long mid = a[n / 2];
        total = (total + mid * mid % P) % P;
    }
    return total;
}
```

`main` calls `pairSum<int>(n, s, A, C)`. The template makes the choice visible: the vector takes `n * sizeof(Store)` bytes, so `pairSum<int>` uses 20 MB and `pairSum<long long>` would use 40 MB. The arithmetic does not depend on `Store`: `x`, `total` and every product are `long long`. The values are only **stored** in 4 bytes. That is the key separation: store small, compute wide.

2 details in this code matter a lot.

First, `vector<Store> a(n)` makes the vector with exactly `n` slots in 1 step. Compare that with `push_back` on an empty vector. A vector that is full doubles its capacity: it allocates a new block twice as large, copies the old items, and only then frees the old block. For a moment both blocks are alive. With `long long` values, the growth from 2^22 slots (32 MB) to 2^23 slots (64 MB) needs 96 MB at that moment, and the program fails with `std::bad_alloc`, a memory limit verdict. Sizing the vector once, or calling `reserve(n)` first, avoids the extra copy.

Second, `(long long)a[i] * a[j]`. Without the cast, `a[i] * a[j]` multiplies 2 `int` values, so C++ computes it in 32 bits. Example 3 breaks it: 46341 · 46341 = 2147488281 does not fit, and the product overflows **before** it is stored anywhere. Writing `long long total` does not help, because the overflow happens on the right side of the `=`. The cast makes the first operand 64-bit, so the whole product is done in 64 bits.

**The Java choice: `int[]` on purpose.** Java generics can't hold primitives, so a generic container such as `ArrayList<Integer>` always boxes. For a few thousand values that is a fair price for convenience. Here it is not, so the Java reference uses a plain `int[] a = new int[n]`: 20 MB, no objects, no boxing. This is a deliberate primitive choice, and it is the main lesson of this problem. The arithmetic mirrors C++: `(long) a[i] * a[j] % P`, with the cast on the first operand.

How do we know `int[]` fits? Java runs with a heap of 64 MB here. The 20 MB array is 1 object, and the rest of the program needs only a little. The boxed list needs more than 100 MB. The difference is not small; it is a factor of 5.

> **Note:** "Store small, compute wide." Keep each value in the smallest type that holds it (`int` for values up to about 2 · 10^9), and cast to 64 bits inside every product. Storage costs memory for all `n` values; a wide temporary costs nothing.

**Why the sum stays safe.** After each step `total` is below P = 10^9 + 7. A reduced prize is below P too, so 2 times it is below 2P. Their sum is below 3P, about 3 · 10^9, which fits easily in 64 bits. Then `% P` brings it below P again. So no step ever comes near 2^63 − 1.

**Python, JavaScript and C.** A Python list of 5 · 10^6 numbers would need well over 64 MB, because every number is an object. The Python reference uses `array("i")` from the standard library: it stores plain 4-byte integers, like `int[]` in Java. Python integers never overflow, so the arithmetic needs no care, only the storage does. JavaScript has the same tool: an `Int32Array` stores 4-byte integers. But JavaScript numbers are doubles, exact only up to 2^53, and a product can reach 10^18. So the JavaScript reference multiplies with a small helper that splits `b` into a high and a low half of 15 bits: each partial product stays below 2^45, which is exact. C uses `malloc` for `n` ints, 20 MB, and `long long` for the arithmetic, the same as C++.

## Writing The Solution

If the storage is clear, the code is short. Sanity checks first:

- Are the values stored in **4-byte** integers (`int[]`, `vector<int>`, `array("i")`, `Int32Array`)?
- Is the C++ vector sized **once**, with no `push_back` growth?
- Is the formula `A * x + C` computed in **64 bits**?
- Is every product cast to 64 bits on the **first** operand: `(long long)a[i] * a[j]`, `(long) a[i] * a[j]`?
- Is every prize reduced mod 10^9 + 7 **before** it is added, and the sum reduced after?
- For odd `n`, is the middle square added **once**, and every other pair **2 times**?

[[code-tabs]]

The C++ and Java references match line by line: make the values, walk `i` from the front and `j` from the back, add the middle square. The C++ version puts the walk inside the `pairSum<Store>` template and calls it with `int`. The Java version keeps everything in `main` and works on `int[]`.

> **Note:** In Java, check the type of every container you fill with millions of values. `List<Integer>`, `Map<Integer, Integer>` and `Integer[]` all box. `int[]` and `long[]` do not.

## Testing / Reflection

Let's run the code on the first sample, `5 7 3 2`. We watch the values being stored, then the 2 pointers meeting in the middle.

[[visual:lane-pairs-dry-run]]

The formula fills `a` with 23, 71, 215, 647 and 1943. Then `i = 0` and `j = 4` add 2 · 23 · 1943 = 89378. Then `i = 1` and `j = 3` add 2 · 71 · 647 = 91874, so `total` = 181252. The pointers meet at index 2, `n` is odd, and the middle square 215 · 215 = 46225 brings `total` to 227477.

**Time complexity:** O(n): 5 · 10^6 steps of the formula and 2.5 · 10^6 pairs.

**Space complexity:** O(n) values of 4 bytes each: 20 MB for the largest `n`.

Interesting observations:

- **The same O(n) can pass or fail.** The brute force and the optimal solution do the same steps. Only the bytes per value differ, and that decides the verdict.
- **A template can make a cost visible.** `pairSum<int>` and `pairSum<long long>` are the same code with a different `sizeof`. Choosing the type is choosing the memory.
- **There are 2 overflows to watch,** and both hide in places that look safe: the product of 2 `int` values, and the sum of many 64-bit products.

How we tested it:

- The brute force, a plain list with Python's exact integers and 1 mod at the end, checked every small test.
- Tests with `n` = 5 · 10^6 and large values catch `ArrayList<Integer>` in Java and `vector<long long>` grown with `push_back` in C++: both run out of the 64 MB.
- Tests with values like 46341, and with every value at 10^9, catch a 32-bit product and a sum that is reduced only at the end.
- Tests with odd and even `n`, and `n` = 1, check the middle stall.

Common mistakes:

- `ArrayList<Integer>` or `Integer[]` for millions of values.
- `a[i] * a[j]` without a 64-bit cast.
- Taking the mod only at the end.
- Forgetting that each facing pair counts 2 times, or counting the middle stall 2 times.
- Computing `A * x + C` in `int`.

Related problems in this chapter: `two-type-stacks` (a generic stack where boxing 10^5 values is a fair price) and `top-frequency-value` (where `int[]` also avoids the `Integer ==` trap).

Interview follow-ups:

- **Can we store only half of the values?** Yes. Store a_1 to a_k with k = ⌈n/2⌉. Then keep running the formula: the next value made is a_(k+1), which faces a stored value near the middle, and each later value faces a stored value 1 place closer to the front. Memory drops to 10 MB.
- **What if the values went up to 10^18?** Then each value needs 8 bytes: `long[]` or `vector<long long>`, 40 MB. Each product would need 128 bits, or a careful multiply-mod.
- **What if `n` were 10^8?** Even `int[]` would need 400 MB, and half of it is still 200 MB. One way out is checkpoints: keep only every 1000th value. The front pointer simply runs the formula forward. For the back pointer, rebuild 1 block of 1000 values from its checkpoint into a small buffer and walk that buffer backwards, block after block. The formula runs about 2 times as often, but the memory drops to about 400 KB of checkpoints plus 1 buffer.
- **Why is Java's heap a hard limit?** The JVM gets a fixed maximum heap (here 64 MB). When it is full and the garbage collector can free nothing, it throws `OutOfMemoryError`, even if the machine has free memory.

**Revision card:** 4-byte storage (`int[]`, `vector<int> a(n)`, `array("i")`): 20 MB; boxed lists over 100 MB; cast to 64 bits on the first operand; mod each prize before adding; walk `i` from the front and `j` from the back.

**Store small and compute wide. Count the bytes per value before you choose a container, and the memory limit stops being a surprise.**
