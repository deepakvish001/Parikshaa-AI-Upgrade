The stress loop gives you a failing test. The smaller that test is, the more it is worth. A test with 3 numbers can be traced by hand in 1 minute. A test with 9 numbers takes much longer, and you may make a mistake while tracing it.

**Shrink in 2 steps.**

1. **Small ranges first.** Start the generator at n from 1 to 6 and values from -9 to 9, or even from -1 to 1. Small values force repeats and ties, so a bug that needs equal values shows up quickly.
2. **Then shrink n.** If the first failure has a big n, run the loop again with n = 1 only, then n = 2 only, then n = 3, and so on. The first n that fails gives you the smallest test of this kind.

You can also shrink 1 failing test by hand: delete 1 number, run both programs again, and keep the shorter input if it still fails. Repeat until no single deletion keeps the failure. (Do this only when the input stays valid after the deletion.)

**Worked example 2: shrinking.** The task: count the pairs i < j with `a[i] + a[j] == k`. The fast idea sorts the array and walks 2 pointers inward. When the sum equals k it counts 1 pair and moves both pointers. That is right when all values are different, and wrong with repeats. With wide ranges, n up to 10 and values from -20 to 20, the first mismatch has n = 9: `19 -20 12 -8 7 -15 7 6 -18` with k = -1, brute 3, fast 2. It is real, but you would need a while to see why. The shrinking part runs values from -1 to 1 with n = 1, 2, 3, ... and stops at n = 3: `0 -1 0` with k = -1. Now the bug is plain: the 2 zeros make 2 pairs with -1, and the fast idea moves both pointers after the first and never sees the second.

**Reading the failing test.** Ask 4 questions, in this order:

1. **What is the right answer, by hand?** Work it out yourself. If the brute disagrees with you, the bug is in the brute or in your reading of the statement. That happens too.
2. **What did the fast solution print?** Note the 2 numbers side by side.
3. **Where do they part?** Print the state of the fast solution at each step for this 1 input (`cur` and `best`, or `l` and `r`), or step through it in the debugger from S3. The first step where the state is wrong is the bug.
4. **After the fix, run again.** First the same seed, which must now pass. Then many new seeds. Then add the small test to your hand-made list, because the same kind of bug likes to come back.

> **Note:** When the loop prints a test, copy it into a file such as `fail1.txt` right away. You can then run `./fast < fail1.txt` while you fix the code, without waiting for the loop.
