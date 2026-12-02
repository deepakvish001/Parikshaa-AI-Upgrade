A stress test is 3 programs that agree on 1 input format.

| file | what it does | the rule |
|---|---|---|
| `brute.cpp` / `Brute.java` | solves the problem in the simplest way: try every stretch, every pair, every subset, every order | it must be obviously correct; speed does not matter |
| `fast.cpp` / `Main.java` | your real solution | unchanged: the same file you will submit |
| `gen.cpp` / `Gen.java` | prints 1 valid input, made from the seed it gets | small sizes, and it must follow every rule of the statement |

**The brute.** Write it fresh, from the statement, never by copying parts of the fast code. A copied loop carries its bug with it, and then both programs agree on the wrong answer. An O(n^3) loop or an O(2^n) search is fine, because n will be at most about 8. If the problem asks for a minimum, try everything and take the minimum. The brute is your judge, so keep it boring.

**The fast solution.** It reads the input and prints the output exactly as on the judge. Do not add debug prints to it while you stress: the outputs must be the same text when the answers agree.

**The generator.** It gets a seed, makes 1 random input from it and prints it. 3 choices matter:

- **Small sizes.** n from 1 to 6 or 8. A small test is quick for the brute and easy to read when it fails.
- **Small values.** From -9 to 9, or from 0 to 3. Small ranges make repeats, ties, zeros and negatives common, and those are where bugs live.
- **Valid input only.** If the statement says the array is sorted, the values are distinct, or k ≤ n, the generator must make sure of it. A mismatch on an input that breaks the rules is a false alarm, and you will waste time on it. Worked example 3 shows one.

Start the stress test with the smallest ranges. Grow them only if 10^4 tests find nothing. A bug that needs n = 50 to show up is rare; most bugs show up with n ≤ 5.
