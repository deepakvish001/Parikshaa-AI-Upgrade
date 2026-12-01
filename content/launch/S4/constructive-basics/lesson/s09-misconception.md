**"My output must match the sample."** It does not, when the statement says that any valid answer is accepted. Take "print a permutation of 1..4 with no number at its own place". The sample may show 4 3 2 1. Your 2 1 4 3 is also right, and so is 2 3 4 1. The judge does not compare your text with the sample. A checker program reads your output and tests the property, like the checkers you wrote in this lesson.

This belief costs time in 2 ways:

- **You chase the sample's construction.** The setter's answer may come from a complicated method, or just from a brute force. Learners try to rebuild it, fail, and think their own simpler answer is wrong. Use the sample to check that you understand the property, not as a target.
- **You panic when your output differs.** Many learners see a different line in their sample run and never submit a correct solution. Run your checker on your output instead. If it says yes, submit.

When does the output have to match exactly? When the answer is unique: a count, a YES or NO, or a construction with a rule that picks 1 answer, such as "the smallest in dictionary order" or "the one with the smallest maximum". Look for those words in the statement. The hands-on task of this lesson is like that. It asks for the smallest line in dictionary order, so there is exactly 1 right output, and the tests compare it exactly.

The opposite mistake is just as real: **"any answer is accepted, so the format does not matter."** The checker still reads tokens. Print exactly n numbers, the -1 the statement asks for (not "NO" or "impossible"), and the YES before the array if the statement wants it. An extra number, a missing one or a value out of range is a Wrong Answer, however good the property is.

1 more trap: the samples are small. A construction that prints the right kind of answer for n = 3 and n = 4 can still fail for n = 1, for odd n, or for the largest n. The samples do not test your construction; your stress loop does.
