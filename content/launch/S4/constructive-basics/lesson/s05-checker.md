A construction can be wrong in 2 ways: the idea fails for some n, or the code has a bug for some n. A **checker** catches both. It is a function that takes the input and your output and says yes or no, the same job the judge's checker does.

A good checker checks **every token**, in this order:

1. **The count.** Exactly n numbers, no more and no less. An extra number or a missing one is a Wrong Answer, even if the rest is perfect.
2. **The range.** Every value is inside the limits: 1..n for a permutation, at most 10^9 if the statement says so, positive if it says positive.
3. **Repeats.** If the values must be distinct, or form a permutation, mark each value in a `seen` array.
4. **The property.** Only now check the real rule: no fixed point, the sum, the gaps, the divisibility.
5. **The -1 side.** When you print -1, the checker has nothing to verify. Compare with a brute force on small inputs instead.

Then you **stress** the construction. A loop calls the builder for every n from 1 to a few hundred, runs the checker on each answer and stops at the first failure. Also feed the checker a few wrong answers and make sure it rejects them: a checker with a bug says yes to everything.

Keep this code in your solution file, but make sure it does not run on the judge. In C++, put it inside `#ifdef LOCAL` and compile at home with `-DLOCAL`. The judge does not define `LOCAL`, so the code is not even compiled there. In Java, write the self-test as a static method that returns `true`, and call it through `assert`. It runs only when you start Java with `java -ea Main`, and the judge runs without `-ea`.

```cpp
#ifdef LOCAL
void selfTest() {
    for (int n = 1; n <= 300; n++) assert(check(n, build(n)) == "");
    assert(check(5, {2, 3, 4, 5, 6}) != "");      // a wrong answer must be rejected
    cerr << "self-test: all ok\n";
}
#endif

int main() {
#ifdef LOCAL
    selfTest();
#endif
    // read, build, print
}
```

```java
static boolean selfTest() {
    for (int n = 1; n <= 300; n++) if (!check(n, build(n)).isEmpty()) return false;
    if (check(5, new long[]{2, 3, 4, 5, 6}).isEmpty()) return false;   // must be rejected
    System.err.println("self-test: all ok");
    return true;
}

public static void main(String[] args) throws IOException {
    assert selfTest() : "self-test failed";            // runs only with java -ea Main
    // read, build, print
}
```

The self-test prints to `cerr` and `System.err`, not to the normal output. So even a local run prints exactly what the judge will see, and you can compare it with the expected output of a sample.

Let the checker return a reason, not just yes or no: "expected 5 numbers, got 4", "9 is repeated", "2 divides 4". When the stress loop stops, the reason and the n tell you what to fix. **Worked example 4** is a full program built this way.
