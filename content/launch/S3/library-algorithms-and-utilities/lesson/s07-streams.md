A Java stream writes a loop as 1 expression: `IntStream.range(0, n)` gives 0 to n − 1, `Arrays.stream(a).sum()` adds an `int[]`, `list.stream().filter(x -> x > 3).count()` counts. They read well and suit short interview tasks.

In CP they have 3 costs:

- **Boxing.** A `Stream<Integer>` holds objects, each a separate `Integer` on the heap. `IntStream` and `LongStream` avoid this.
- **Overhead.** Each stage is a lambda call, and the 1st stream in a program loads extra library code.
- **Hidden overflow.** `IntStream.sum()` returns an `int` and wraps. Use `asLongStream().sum()`.

We timed sums of 10^7 values on our own test machine (OpenJDK 21, after warm-up, a few runs); read them as rough, since a judge will differ. A loop over an `int[]` and `Arrays.stream(a).sum()` each took about 5 to 10 ms, a loop over a `List<Integer>` about 30 ms, `list.stream().mapToLong(...)` about 50 ms, and a boxed `reduce` about 200 ms. Primitive streams are fine; boxed ones are several times slower.

So in a contest, loop over primitive arrays. In an interview, use a stream when it is clearer and you can say what it costs.

**The same sum both ways.** Both programs add 1 to 10^6 with a loop and with 1 call, and check n(n + 1) / 2. C++ has no streams; its 1-call version is `accumulate` with `0LL`.
