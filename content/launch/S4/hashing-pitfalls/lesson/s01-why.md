In the hashing chapters you used `unordered_map` and `HashMap` as if every lookup cost O(1). On a normal test it does. This chapter is about the tests that are not normal: tests written to make your hash map slow, or to make 2 keys that should be different look the same.

3 traps catch good programmers again and again:

- **Anti-hash tests.** In C++, `unordered_map<long long, int>` with the default hash can be made to put every key into 1 bucket. Then each lookup walks a list of 10^5 keys, and a solution that should run in 50 ms runs for many seconds. Contest setters and hackers add such tests on purpose.
- **Boxing and the Integer cache.** In Java, `HashMap<Integer, Integer>` stores objects, not numbers. That costs memory and time, and it hides a bug: `map.get(x) == other.get(x)` compares 2 objects. It gives the right answer for counts up to 127 and the wrong one from 128 on.
- **Bad composite keys.** A point, a ticket or a segment needs 1 key made of 2 or more numbers. `x + y`, `x * 100 + y`, a 32-bit product or 2 numbers glued as text without a separator make different pairs share 1 key, and the answer is quietly wrong.

None of these is a new algorithm. Each is a small habit: a safe hash, `equals` instead of `==`, and a key that is 1 to 1. You will measure the first trap on a real compiler, model the second, and break a few keys on purpose. The 6 problems after this lesson use counting ideas you already know from S4 hashing patterns; what is new is that their tests attack exactly these traps.
