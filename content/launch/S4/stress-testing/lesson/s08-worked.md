Examples 1 and 2 sit in the sections they teach. Here they are next to the 3rd, so you can pick 1 and run it again.

| program | section | the bug it finds | the smallest failing test it prints |
|---|---|---|---|
| example 1: a stress run | compare loop | `best = 0` in Kadane | n = 1, a = -6: brute -6, fast 0 |
| example 2: shrinking | the small failing test | 2 pointers count 1 pair per match | `0 -1 0`, k = -1: brute 2, fast 1 |
| example 3: a valid generator | this section | the search never returns n | `0 0 1 1`, x = 11: brute 4, fast 3 |
| the dry-run program | dry run | `best = 0` in Kadane | `-1 -3`: brute -1, fast 0 |

**Worked example 3: the generator must make valid input.** The task: the array is sorted, so print the first index i with `a[i] >= x`, or n if there is none. The fast solution is a binary search that starts with `hi = n - 1`. It can never return n, so it fails whenever x is bigger than every value. The generator makes a sorted array the safe way: each value is the one before plus a random step from 0 to 3. With seed 99 the loop stops at test 1: `0 0 1 1` and x = 11, where the brute says 4 and the fast solution says 3. The fix starts `hi` at n; then 2000 tests match.

The last line of the output shows the other side. The fixed search is run with a generator that forgets to sort: values from 0 to 9 in any order. It "fails" at test 5, on `6 4` with x = 5. The search is right; the input breaks the rule "sorted", and on unsorted input a binary search means nothing. **A mismatch on invalid input is a bug in the generator, not in your solution.** Before you trust a mismatch, check that the input follows every rule of the statement.

**Guess first.** In example 1, what is the first failing test if values go from 0 to 9 instead? There is none: with no negative value, the largest stretch sum is never below 0, so `best = 0` does no harm, and all 1000 tests match. Small ranges must include the dangerous values. In example 3, would `hi = n - 1` fail if x went only from 0 to 3? Yes, but less often. Over the same 2000 tests, x is above every value 1121 times when x goes up to 12, and only 232 times when it goes up to 3. A range that is too narrow can hide a bug as well.

**Change them.** In example 1, change -9 to 0 and see the bug hide. In example 2, change the values back to -20..20 in the shrinking part and see how much longer the smallest test gets. In example 3, delete the `sorted ?` part of the generator and watch the fixed search "fail".
