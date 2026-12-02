Signs that a hashing trap is waiting:

- The problem has open hacks, or uniform tests "made after the contest". Expect anti-hash tests against `unordered_map`.
- The keys are large numbers that the input chooses freely (up to 10^9 or 10^18), and n is around 10^5 to 2 · 10^5.
- The answer compares 2 counts, 2 sums or 2 maps, and you are writing Java.
- The key is a pair, a point, a segment or a few numbers together.

A plan before you submit:

1. C++: is every `unordered_map` and `unordered_set` with integer keys using `SafeHash`? If not, switch to `map`, or sort and scan.
2. Java: is any `==` comparing 2 `Integer`, `Long` or other boxed values? Change it to `.equals` or compare `int` values.
3. Composite keys: is the key 1 to 1? Write the largest part and the largest key; check the multiplication happens in 64 bits; add an offset for negatives; normalise the order if it does not matter.
4. Make a stress test with the worst keys you can think of: all multiples of 1 number, all equal, all counts above 127.

Interviews ask about this as theory more often than as code: "what is the worst case of a hash map, and how would you avoid it?" A good answer names the O(n) worst case, the reason (many keys in 1 bucket), and the fixes: a randomised hash, a balanced tree map, or Java's tree buckets.
