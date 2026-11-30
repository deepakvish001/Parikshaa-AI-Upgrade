## Problem

**Kabir has a pile of chits. Each chit holds either two numbers or two words. For each chit, print the bigger value: the larger number, or the word that comes later in dictionary order. If both values are equal, print that value once.**

```
Input:
4
num 9 10
word mango apple
num -5 -12
word tara tara

Output:
10
mango
-5
tara
```

10 is larger than 9. "mango" comes after "apple" in the dictionary. −5 is larger than −12. The last chit has the same word twice, so we print it once.

## Understand The Problem

Let's not jump to code. Let's read slowly and ask questions first.

> **Note:** This chapter is about writing one piece of code that works for many types. Here the same question, "which one is bigger?", is asked of two different types. That is the signal for a template (C++) or a generic method (Java).

Break the statement into parts:

- **Each chit has a kind.** `num` means two integers. `word` means two lowercase words.
- **Bigger means two different things.** For numbers it is the usual order: −12 < −5 < 9 < 10. For words it is dictionary order: "apple" < "mango" < "tara".
- **Equal values print once.** Printing either one is the same text, so we just return one of them.

### Questions about the input

- How many chits? **1 to 10^4.**
- How large can a number be? **Up to 10^18 in absolute value.** That is 19 digits.
- Can numbers be negative? **Yes.**
- How long is a word? **1 to 20 lowercase letters.**

### Questions about the output

- One line per chit, in the input order.
- A number is printed in normal form, like `-5`, never `-05`.

Now we know the input, the output and the two dangers: big numbers and comparing the wrong way.

## Coming Up With The Solution

Let's try a few chits by hand.

**Example 1:** `num 9 10` → 10.

**Why this example?** As text, "9" comes after "10", because the first character '9' is bigger than '1'. A program that compares numbers as text prints 9 here.

**Example 2:** `word zoo zookeeper` → zookeeper.

**Why this example?** One word is the start of the other. In dictionary order the shorter one comes first, so "zookeeper" is bigger.

**Example 3:** `num -1 -10` → −1.

**Why this example?** As text, "-10" is longer than "-1" and starts with it, so text order says "-10" is bigger. As numbers, −1 is bigger. Negative numbers break text comparison in a second way.

**Example 4:** `num 2147483648 2147483647` → 2147483648.

**Why this example?** 2147483648 is 2^31. It is the first number that does not fit in a 32-bit `int`.

Observations:

- The rule is the same for both kinds: "if a < b, the answer is b, else a". Only the meaning of `<` changes.
- Numbers must be compared as numbers. Words must be compared as text.
- 10^18 does not fit in a 32-bit `int` (max 2147483647). It fits in a 64-bit `long long` / `long` (max about 9.2 · 10^18).

### Brute force

The plain way is to write two functions:

```
biggerNumber(a, b): if a < b return b else return a
biggerWord(a, b):   if a < b return b else return a
```

Look at them. They are the same code with different types. In C (no templates) this is all we can do, and it is fine. But if a third kind came, like fractions, we would copy the code a third time.

A tempting shortcut is to skip the types: read both values as text and compare the text for every chit. Words work. **But this gives the wrong answer!** For `num 9 10` text order says 9, and for `num -1 -10` it says −10. Text order is not number order.

Another tempting shortcut is to read numbers into `int`. It passes small tests. At 2147483648 the read fails in C++, and Java's `Integer.parseInt` throws an exception.

> **Note:** A wrong type often passes the samples. Always check the largest value in the constraints before you pick `int`.

### Optimal

Write the rule once and let the compiler fill in the type.

In C++, a function template:

```
template <typename T>
T bigger(const T& a, const T& b) {
    if (a < b) return b;
    return a;
}
```

When we call `bigger(a, b)` with two `long long` values, the compiler writes a copy of `bigger` for `long long`. When we call it with two `string` values, it writes another copy for `string`. Both copies are as fast as hand-written code. `string` already has `<` for dictionary order. We pass by `const T&` so a long string is not copied.

In Java, a generic method:

```
static <T extends Comparable<T>> T bigger(T a, T b) {
    if (a.compareTo(b) < 0) return b;
    return a;
}
```

`T extends Comparable<T>` says: T must know how to compare itself. `String` and `Long` both do. Java generics work only with objects, so `long` cannot be used as T. We use `Long`, the wrapper class. Java turns a `long` into a `Long` for us; this is called **autoboxing**.

> **Note:** With `Long` values, compare with `compareTo` or `equals`, never with `==`. `==` on two objects asks "same object?", not "same number?". The next problem in this chapter shows how that breaks.

Is boxing slow? Each `Long` is a small object on the heap. For 10^4 chits that is 2 · 10^4 objects, which is nothing. For millions of values in a hot loop it would matter.

Python and JavaScript have no declared types, so one plain function already works for both kinds. In JavaScript, numbers above 2^53 lose precision, so we use `BigInt`.

## Writing The Solution

Sanity checks first:

- Are numbers read into a **64-bit** type (`long long`, `Long`, `BigInt`)?
- Is the comparison `a < b`, so equal values return `a` and print once?
- Are words compared as text and numbers compared as numbers?
- Is there one output line per chit?

[[code-tabs]]

> **Note:** In Java, `bigger(a, b)` with `Long` arguments returns a `Long`. `String.valueOf` turns it back into text. No `==` anywhere.

## Testing / Reflection

Let's run the code on the first sample and watch `a`, `b` and the answers.

[[visual:bigger-dry-run]]

**Time complexity:** O(1) per number chit and O(L) per word chit, where L ≤ 20 is the word length. In total O(t · 20).

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A template is a recipe.** C++ writes one real function per type you use. No time is lost when the program runs.
- **Java generics are one function for objects.** That is why `long` must become `Long`. The cost is small here.
- **Text order and number order agree only for non-negative numbers with the same number of digits.** Everywhere else they can disagree.

Common mistakes:

- Comparing numbers as text.
- Reading numbers into `int`.
- Using `==` on `Long` objects in Java.

Related problems in this chapter: `same-number-check` (when `==` on `Integer` lies) and `generic-pair-ranking` (a generic pair that sorts by two keys).

Interview follow-ups:

- What if the chit could hold fractions like `3/4`? Write a `Fraction` type with its own `<` (C++) or `Comparable` (Java). `bigger` does not change at all.
- What if a chit had k values instead of 2? Use the same template in a loop: `best = bigger(best, next)`.

**Revision card:** one rule, many types: `template <typename T>` in C++, `<T extends Comparable<T>>` in Java; numbers in 64-bit, compare objects with `compareTo`.

**Write the rule once; let the type decide what "bigger" means.**
