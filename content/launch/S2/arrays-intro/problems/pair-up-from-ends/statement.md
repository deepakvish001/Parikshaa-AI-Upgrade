It is annual day practice at a school in Lucknow. Ms. Rekha has `n` students standing in one line for a folk dance, and each student wears a badge with a number. She makes pairs from the two ends of the line: the first student dances with the last one, the second with the second-last one, and so on, moving inward.

If the number of students is odd, one student is left in the middle with no partner. That student leads the dance alone.

**Print the pairs, one pair per line, from the outside in. If one student is left in the middle, print that badge alone on the last line.**

Store the badge numbers in an array and write one function:

- `printPairs(a)` prints the pairs of `a`. Each line is two badge numbers `x y` with one space: `x` from the left end, `y` from the right end. In Java and JavaScript the function also gets `out` and adds each line to it.

Print each pair only once. Two students can wear the same badge number. When `n` is even, there is no middle student and nothing is printed alone.
