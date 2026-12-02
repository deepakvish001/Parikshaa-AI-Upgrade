## Problem

**Given `n` points `(x, y)` with `|x|, |y| ≤ 10^9` and `q` questions, each a point `(x, y)`, print `YES` for a question whose point is in the list and `NO` otherwise.**

```
Input:
3 4
2 -1
0 5
-3 4
0 5
5 0
-3 4
2 1

Output:
YES
NO
YES
NO
```

The borewells are at `(2, -1)`, `(0, 5)` and `(-3, 4)`. The questions `(0, 5)` and `(-3, 4)` are in the list. `(5, 0)` is `(0, 5)` with the coordinates swapped, and `(2, 1)` is `(2, -1)` with the sign flipped; neither is in the list.

The lookup itself is something you have done before: in S4 `distinct-cells-on-walk` you put grid points into a set, and in `aligned-lamp-posts-pairs` you counted by a coordinate. What is new here is the **key**. A hash set stores 1 key per item. A point is 2 numbers. Turning 2 numbers into 1 key looks trivial, and there are at least 3 natural ways to do it that give 2 different points the same key. This problem is about seeing those 3 traps before they cost you a submission.

## Understand The Problem

Let's say exactly what "the same point" means. 2 points are the same when **both** coordinates match: `x1 = x2` and `y1 = y2`. Order matters, `(3, 8)` is not `(8, 3)`. Sign matters, `(2, 1)` is not `(2, -1)`.

So the set we want is a set of **pairs**. Some languages give you that for free: Python can put the tuple `(x, y)` straight into a `set`, and Java can use a `record` or a class with `equals` and `hashCode`. But very often you will want a single number or a single string as the key, because it is faster, uses less memory, or because the language has no hash for pairs. C++ `std::unordered_set<pair<int, int>>` does not even compile, because the standard library has no `std::hash` for `pair`.

The key must be **injective**: different points must give different keys. If 2 different points share a key, the set cannot tell them apart, and a question about a point that is not listed gets `YES`.

The shape of the solution:

```
for each listed point: key = encode(x, y); add key to a set
for each question:     key = encode(x, y); print YES if key is in the set, else NO
```

Everything depends on `encode`.

> **Note:** A wrong key does not crash and does not slow you down. It quietly answers `YES` for a point that is not there, and only on inputs where 2 points happen to collide. Random tests almost never hit that, so the bug survives every sample. Prove that your key is injective; do not test it into existence.

### Questions about the input

- How many points and questions? **Up to 5 · 10^4 each.**
- How big is a coordinate? **From -10^9 to 10^9.** Both signs, both axes.
- Can a point be listed twice? **Yes.** A set ignores the second copy, which is what we want.
- How many different values can 1 coordinate take? **2 · 10^9 + 1.** This number is the base of our encoding.

### Questions about the output

- How many lines? **Exactly `q`,** 1 per question, in order.
- Can a question have both answers? **No.** It is `YES` or `NO`.

## Coming Up With The Solution

Let's work a few cases by hand.

**Example 1:** list `(2, -1)`, `(0, 5)`, `(-3, 4)`; questions `(0, 5)`, `(5, 0)`, `(-3, 4)`, `(2, 1)` → `YES NO YES NO`.

**Why this example?** It has a swapped point and a sign-flipped point. A key that ignores order, like `x + y`, says `YES` for `(5, 0)`; a key that ignores sign, like `|x|` and `|y|`, says `YES` for `(2, 1)`.

**Example 2:** list `(12, 3)`, `(4, 15)`; questions `(1, 23)`, `(41, 5)`, `(12, 3)` → `NO NO YES`.

**Why this example?** Glue the digits of `(12, 3)` and you get `123`; glue `(1, 23)` and you also get `123`. The same happens with `(4, 15)` and `(41, 5)`, both `415`. It shows why a string key needs a separator.

**Example 3:** list `(10^9, -10^9)`, `(-10^9, 10^9)`; questions `(10^9, 10^9)`, `(-10^9, 10^9)`, `(-10^9, -10^9)` → `NO YES NO`.

**Why this example?** The extreme corners. A number key built for these values must be large, and this is where 32-bit arithmetic breaks.

Let's start from index 0 with the number key. Think of a 2-digit number in base 10: `47 = 4 · 10 + 7`. The digit 7 is in `0..9`, so it never spills into the tens place, and every pair of digits gives its own number. We do the same with a huge base.

1. **Make both coordinates non-negative.** Add `OFF = 10^9`. Then `x + OFF` and `y + OFF` are in `0..2 · 10^9`.
2. **Choose the base 1 larger than the largest "digit".** `W = 2 · 10^9 + 1`.
3. **Key = `(x + OFF) · W + (y + OFF)`.** The second "digit" `y + OFF` is less than `W`, so it never spills into the first.

Point `(0, 5)`: `(0 + 10^9) · 2000000001 + (5 + 10^9) = 2000000002000000005`. Point `(5, 0)`: `2000000012000000005`. Different, as they must be.

How big can the key get? The largest is at `(10^9, 10^9)`: `2 · 10^9 · (2 · 10^9 + 1) + 2 · 10^9 = 4000000004000000000`, about `4 · 10^18`. A signed 64-bit integer holds up to about `9.22 · 10^18`. **It fits, with room to spare, but only in 64 bits.**

Observations:

- **The key is a 2-digit number in base `W`.** It is injective exactly when every "digit" is in `0..W - 1`.
- **Negative coordinates must be shifted first.** A negative "digit" borrows from the one above it.
- **The product needs 64 bits,** and it needs them **before** the multiply, not after.
- **A string key needs a separator,** or the boundary between the 2 numbers is lost.

### Brute force

Keep the list as it is and compare each question with every point.

```
for each question (x, y):
    answer = NO
    for each listed point (px, py):
        if px == x and py == y: answer = YES
    print answer
```

No key, no trap: it compares both coordinates directly. But it costs `n · q` comparisons, `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` at the limits, which is too slow for 1 second in any language and hopeless in Python. It is our `brute.py` on small tests.

### Optimal

Encode each point as 1 number with the formula above, put the listed keys in a hash set, and answer each question with 1 lookup. That is O(n + q) expected.

Now the 3 traps, each a real wrong solution in our tests.

**Trap 1: the multiply happens in 32 bits.** In Java:

```java
final int OFF = 1000000000;
final int W = 2000000001;
long key = (x + OFF) * W + (y + OFF);   // x, y are int
```

The variable is a `long`, so it feels safe. **But this gives the wrong answer!** Java (and C++) work out the right-hand side first, with the types of its parts. `x`, `OFF` and `W` are all `int`, so `(x + OFF) * W` is an `int` multiply that wraps around modulo 2^32, and only the wrapped result is widened to `long`. Many different points now share a key. A concrete pair: `(0, 0)` and `(2, 294967294)`. The first parts differ by `2 · W = 4000000002`, and `4000000002 - 2^32 = -294967294`, so after the wrap the first part of `(2, ...)` is 294967294 smaller, and the `y` part makes up exactly that difference. Ask about `(2, 294967294)` with only `(0, 0)` listed, and the program prints `YES`.

**Why does it happen?** The type of the variable on the left never changes how the right side is computed. The fix is to make a part 64-bit before the multiply: read `x` and `y` as `long`, or declare `OFF` and `W` as `long`, or cast `(long)(x + OFF) * W`. In C++ the same rule holds: `int` times `int` is `int`, even inside `long long key = ...`. In C++ the overflow of a signed `int` is even undefined behaviour, so the program may do anything; in Java it is a defined wrap, which is why the Java version silently gives wrong answers.

**Trap 2: glued digits.** In Python:

```python
key = str(x) + str(y)
```

`(12, 3)` becomes `"123"` and `(1, 23)` becomes `"123"`. Signs do not save you: `(-1, 23)` and `(-12, 3)` are both `"-123"`. The string has lost the place where 1 number ended. The fix is a separator that cannot appear inside a number: `f"{x},{y}"`. Now `"12,3"` and `"1,23"` differ. Python can also use the tuple `(x, y)` directly, which is the cleanest.

**Trap 3: forgetting the negatives.** In C++:

```cpp
const long long W = 1000000001LL;
long long key = x * W + y;
```

`W = 10^9 + 1` is enough room for `y` in `0..10^9`, and the multiply is 64-bit, so it looks careful. But `y` can be negative. Then `(5, -1)` gives `5W - 1`, and `(4, 10^9)` gives `4W + 10^9 = 4W + (W - 1) = 5W - 1`. The same key. The negative `y` borrowed 1 from the `x` part, like `47` written as `5` tens and `-3` ones. The fix is the shift: add `OFF` to both coordinates so every "digit" is in `0..W - 1`.

**How to see these coming in a contest:** whenever you pack several numbers into 1 key, ask 3 questions. Is every part in `0..W - 1` (shift negatives)? Is the base larger than the largest part? Is the arithmetic 64-bit from the first multiply (and does the largest key fit)? For a string key, ask: is there a separator?

Which of the correct keys should you pick? All 3 are right, and they differ in cost. The **number key** is 8 bytes, hashes fast and compares in 1 step; it is the usual choice in C++ and Java once you have checked the bound. The **string key** `"x,y"` is easy to get right and works in every language, including JavaScript, but each key is a new string of up to 23 characters that must be built, hashed letter by letter and stored; for 10^5 points that is fine, for 10^7 it is not. The **pair key** (a Python tuple, a Java `record`, a C++ `pair` with your own hash) keeps the 2 numbers apart by design, so there is nothing to prove, but in Java every pair is an object holding 2 boxed or primitive fields, which is the heaviest of the 3. A good habit is to write the number key with its bound check as a comment right above it, so the next reader sees why it cannot collide.

**C++: shifted key in `long long`, a safe hash set.**

```cpp
const long long OFF = 1000000000LL;
const long long W = 2000000001LL;
unordered_set<long long, SafeHash> seen;
seen.reserve(2 * n + 1);
for (int i = 0; i < n; i++) {
    long long x, y;
    cin >> x >> y;
    seen.insert((x + OFF) * W + (y + OFF));
}
```

`SafeHash` is splitmix64 with a random offset fixed when the program starts. This chapter's lesson explains why: gcc's `unordered_set` hashes an integer to itself, so a test author can choose keys that all fall in 1 bucket. Here the keys come from coordinates the tests choose, so we do not take that bet. `reserve` sets the bucket count once, so the table is not rebuilt as it grows.

**Java: the same with `long` parts.**

```java
final long OFF = 1000000000L;
final long W = 2000000001L;
HashSet<Long> seen = new HashSet<>(2 * n + 1);
for (int i = 0; i < n; i++) {
    long x = in.nextLong(), y = in.nextLong();
    seen.add((x + OFF) * W + (y + OFF));
}
```

`OFF` and `W` are `long`, and so are `x` and `y`, so every step is 64-bit. Each key is boxed into a `Long` object for the `HashSet`, which costs memory and time, but 5 · 10^4 keys is small. For millions of keys, sort a `long[]` and use `Arrays.binarySearch` instead, which is what the C reference does.

**Why is it correct?** For every point, `x + OFF` and `y + OFF` are in `0..W - 1`. If 2 points had the same key, then `(x1 + OFF) · W + (y1 + OFF) = (x2 + OFF) · W + (y2 + OFF)`. Taking both sides modulo `W` gives `y1 = y2`, and then the first parts are equal, so `x1 = x2`. So different points always have different keys, and the set answers exactly "is this point listed?".

## Writing The Solution

Sanity checks:

- Is every coordinate shifted by `10^9` before it is used as a "digit"?
- Is `W` at least `2 · 10^9 + 1`?
- Is the multiply done in 64 bits, with 64-bit parts?
- If you use strings, is there a separator?
- Do you print 1 line per question, in order?

[[code-tabs]]

Python uses the number key; Python integers never overflow, so the trap there is only the glued string. C++ and Java use the 64-bit key in a hash set. C has no hash set, so it sorts the keys and answers each question with a binary search, O((n + q) log n). JavaScript is the odd one: its numbers are exact only up to 2^53, about `9 · 10^15`, and our keys reach `4 · 10^18`, so the number key would round different points to the same value. The JavaScript reference uses the string `x + "," + y` instead.

## Testing / Reflection

Let's run the code on Example 1 and watch each point become 1 number.

[[visual:borewell-dry-run]]

The 3 listed borewells become 3 keys. `(0, 5)` and `(-3, 4)` produce keys that are in the set; `(5, 0)` and `(2, 1)` produce keys that are not, so the answers are `YES NO YES NO`.

**Time complexity:** O(n + q) expected with a hash set, O((n + q) log n) with sorting and binary search. For 10^5 points and questions, about 10^5 hash operations, against 2.5 · 10^9 comparisons for the brute force.

**Space complexity:** O(n) for the keys.

Interesting observations:

- **A number key is a 2-digit number in base `W`.** Shift so every digit is in `0..W - 1`, and pick `W` larger than every digit.
- **The type of the variable does not change the arithmetic on the right.** `long key = intA * intB` multiplies in 32 bits.
- **A string key needs a separator.** Without it, the boundary between the numbers is lost.
- **JavaScript numbers lose exactness above 2^53,** so big number keys must be strings or `BigInt` there.

How we tested it:

- The brute force checked every small test.
- Tests with pairs like `(0, 0)` and `(2, 294967294)`, built so their keys match when computed in 32 bits, catch the `int` multiply. There are thousands of such pairs in the large anti tests.
- Tests with `(12, 3)` and `(1, 23)`, with and without minus signs, catch the glued string.
- Tests with `(5, -1)` and `(4, 10^9)` catch the missing shift.
- The 4 corners of the map check that the largest key fits.
- Random tests mix listed points, swapped points, sign-flipped points and neighbours.

Common mistakes:

- An `int` multiply hidden inside a `long` or `long long` assignment.
- `str(x) + str(y)` with no separator.
- `x * W + y` with a negative `y` and no shift.
- A base `W` that is too small, like `10^9` for values up to `2 · 10^9`.
- `x + y`, `x * y` or `x ^ y` as a key: easy to type, and full of collisions.
- In C++, trying `unordered_set<pair<int, int>>`, which does not compile without your own hash.

Related problems in this chapter: `same-count-registers` (the Java `Integer` cache trap), and `duplicate-segments-count`, which needs a key made of 4 coordinates.

Interview follow-ups:

- **What if there are 3 coordinates, `(x, y, z)`?** 3 "digits" of size `2 · 10^9 + 1` need about `8 · 10^27`, far above 64 bits. Use a tuple, a string with separators, or 2 hash keys combined; or sort the triples and binary search.
- **What if coordinates are only up to `10^4`?** Then `W = 2 · 10^4 + 1` and the largest key is about `4 · 10^8`, which fits even in an `int`. Do the bound check every time instead of assuming.
- **How do you hash a `pair` in C++?** Write a struct with `operator()` that combines both halves, for example `splitmix64(a * W + b)`, or use `std::map<pair<int, int>, ...>`, which needs only `<`.
- **Could you use `x * 31 + y` as the key?** As a **hash** for a hash set that also checks equality, yes: collisions only cost time. As a **key** that replaces the point, no: collisions give wrong answers. Know which one you are writing.

**Revision card:** key = `(x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`, 64-bit before the multiply, max about `4 · 10^18`; or `"x,y"` with a separator. Traps: 32-bit multiply, glued digits, negative `y` without a shift.

**A composite key is a number in a base you choose: shift every part into its digit range, make the base big enough, and do the arithmetic in a type that holds the largest key.**
