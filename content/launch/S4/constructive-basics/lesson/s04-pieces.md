Most constructions are glued together from a few pieces. Know each piece well: what it gives you and when it breaks. Then many problems take 2 minutes. **Worked example 3** prints each piece for n = 8 and checks it for every n from 2 to 500.

| piece | for n = 8 | what it gives | when it breaks |
|---|---|---|---|
| alternating | 0 1 0 1 0 1 0 1 | no 2 equal neighbours | when the 2 counts differ by more than 1 |
| reverse | 8 7 6 5 4 3 2 1 | every neighbour drops; the most inversions | when you need fewer drops: keep a prefix sorted |
| 1..n shift | 2 3 4 5 6 7 8 1 | no number at its own place | n = 1 |
| zig-zag | 1 3 2 5 4 7 6 8 | a1 < a2 > a3 < a4 ... | never: it is 1..n with pairs swapped |
| pairing i with n + 1 − i | (1,8) (2,7) (3,6) (4,5) | n/2 pairs with the same sum n + 1 | odd n: the middle number has no partner |

How the pieces combine:

- **Sorted prefix, reversed tail.** 1, 2, ..., m, then the rest in falling order. The tail decides how many drops or inversions there are, and the prefix keeps the start as small as possible. This is how you get "exactly k" of something with the smallest answer. It is the hands-on task of this lesson.
- **Odd and even parts.** Put all of 1 kind first and the other kind after it, or interleave them. Many properties of sums and differences depend only on parity.
- **Fix the last 1 or 2 places.** Many pieces work for even n only. For odd n, build the answer for n − 1 and then place the last number by hand. Pairing is the example: for odd n the middle number (n + 1)/2 stays alone, and you must check whether the problem allows that.
- **Greedy from 1 end.** Take the largest value that still leaves the rest solvable, then repeat. This is how you hit an exact sum or an exact count.

When you read a new problem, ask 2 questions: which piece gives the property for free, and what is left to fix by hand? Write each piece as a small function, like `zigzag(n)`, with its own check, like `okZigzag(a)`. Then a check for every n is 1 loop, as in the program.

Look at how the zig-zag is built: start from 1..n and swap positions 2 and 3, 4 and 5, and so on. Each swap makes a peak, and the part after it is still sorted. The dry run walks through this for n = 7.
