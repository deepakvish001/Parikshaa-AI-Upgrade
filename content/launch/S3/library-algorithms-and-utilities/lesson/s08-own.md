Write the code yourself when:

- **Java has no such function:** `next_permutation`, a lower bound that returns the first match, `unique` on an array, `partial_sum`.
- **The question is not "≥ x".** Binary search on the answer, such as "the smallest speed that finishes in time", searches a yes or no test over numbers from 1 to 10^9, not an array.
- **The library hides a cost you cannot pay,** such as boxing 10^6 values into a `List<Integer>` only to call `Collections.max`.
- **You are asked to show the inside.** Interviewers often want binary search or next permutation by hand first.

Then copy the library's contract: a half-open range, "the first element ≥ x", and n when there is none, so you can test yours against the library.
