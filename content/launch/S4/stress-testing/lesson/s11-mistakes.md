**"My brute is the fast code without the clever part."** If the brute shares a loop, a helper or a reading step with the fast code, it shares its bugs, and both agree on the wrong answer. Write the brute from the statement, with the plainest loops you can.

**"The generator can make any input."** It must make only valid input. Sorted when the statement says sorted, distinct when it says distinct, k ≤ n, a tree that is really a tree. Example 3 showed a mismatch that was the generator's fault.

**"Bigger random tests find more bugs."** Bigger tests find a bug less often per second and give you a test you cannot read. Start small: n up to 6, values up to about 9. Grow the ranges only when 10^4 small tests find nothing.

**"Small values are always enough."** They are not, in 2 cases. Values from 0 to 9 never test negatives, as the "Guess first" part of example 1 showed. And small values never overflow. Pick small ranges that still contain the dangerous values: negative, 0, equal, and 1 run at the largest limits.

**The seed is set inside the loop.** `mt19937 rng(5);` or `new Random(5)` written inside the loop makes the same test every round, and 1000 "tests" are really 1. Make the generator once, before the loop, or use the loop number as the seed.

**Not printing the seed.** A seed from the clock is fine, but if you do not print it, a failing test is gone after the run. Print the seed or the input, always.

**Forgetting to recompile.** You fix `fast.cpp`, run `stress.sh`, and it fails the same way, because the old binary ran. The script above compiles first for this reason.

**"1000 tests pass, so it is correct."** A stress test that finds nothing is not a proof. It says only that the bug, if there is one, is rare on small inputs. Greedy ideas especially can fail only on a pattern your generator never makes. Use stress tests together with a reason for why the idea is right.

**Debug prints left in the fast code.** A line like `cerr << cur` is harmless, but `cout << cur` changes the output, and the loop then reports a mismatch on every test. Print debug lines to `cerr` or `System.err`.
