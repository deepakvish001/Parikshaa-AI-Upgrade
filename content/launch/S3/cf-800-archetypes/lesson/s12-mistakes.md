**"If the pattern fits, no proof is needed."** A pattern that fits 5 cases, or even 40, can still be wrong, and the judge has the case where it breaks. 2 real examples, each easy to check with a few lines of code:

- The greedy coin rule from the dry run matches n = 1 to 5 and fails at n = 6.
- n · n + n + 41 is prime for every n from 0 to 39. At n = 40 it is 1681 = 41 · 41.

A proof at the 800 level is 2 or 3 sentences: "the operation keeps the parity, so an odd count never reaches 0" (NO); "sweep from left to right, each step fixes 1 more place" (YES); "any best answer can be changed into the greedy one without getting worse" (greedy). If you cannot, run your fast version against a brute force on every small input. 5 minutes of this costs less than a Wrong Answer.

Other mistakes:

**"Only the YES side needs care."** NO needs a reason too: an invariant, or a count that is too small.

**"The samples pass, so the corners are fine."** Samples are small cases too, like checking a pattern on 3 values. Test n = 1, all equal, and the largest values yourself.
