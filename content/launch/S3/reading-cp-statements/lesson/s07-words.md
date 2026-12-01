Each word has 1 exact meaning in a statement. Learn them like syntax.

**Parts of an array or a string**

| Word | Precise meaning |
|---|---|
| subarray | Contiguous part: a_l, ..., a_r |
| substring | Contiguous part of a string |
| subsequence | Delete some elements, keep the order; not always contiguous |
| subset | Any choice of elements; order does not matter |
| segment | A subarray [l, r], or the numbers l to r |
| prefix | Starts at the 1st element |
| suffix | Ends at the last element |
| adjacent | Next to each other: i and i + 1 |
| consecutive | No gap: positions 4, 5, 6 or values 7, 8, 9 |
| cyclic shift | Move the 1st element to the end |

**Counting and comparing**

| Word | Precise meaning |
|---|---|
| at most k | ≤ k |
| at least k | ≥ k |
| exactly k | = k |
| does not exceed | ≤ |
| strictly | No equality: "strictly greater" is > |
| distinct | Different |
| pairwise distinct | Every 2 elements differ |
| occurrence | 1 appearance of a value |
| frequency | How many times a value appears |
| minimum number of operations | Fewest moves; can be 0 |

**Order**

| Word | Precise meaning |
|---|---|
| increasing | Usually strict: each next is bigger |
| non-decreasing | Each next is ≥; equal neighbours allowed |
| decreasing | Usually strict: each next is smaller |
| non-increasing | Each next is ≤ |
| sorted | Non-decreasing, unless stated |
| lexicographically smaller | Dictionary order: the 1st differing position decides; a prefix is smaller |
| lexicographically smallest | First in that order |
| permutation of length n | Each of 1 to n exactly once |
| palindrome | Same from both ends |
| 1-indexed | Positions start at 1 |

**Numbers**

| Word | Precise meaning |
|---|---|
| integer | Whole number; may be negative or 0 |
| positive | > 0 |
| non-negative | ≥ 0 |
| divisor | d divides x: x mod d = 0 |
| multiple | m mod k = 0 |
| divisible by | x mod d = 0 |
| parity | Even or odd |
| prime | Exactly 2 divisors; 1 is not prime |
| coprime | gcd is 1 |
| modulo 10^9 + 7 | Print the remainder after dividing by 1000000007 |

**Output and promises**

| Word | Precise meaning |
|---|---|
| print any | Any correct answer; a checker verifies it |
| if there are multiple answers | Same as "print any", unless it names one |
| if it is impossible | Often print -1 or NO |
| in any case | YES, yes, yEs all accepted |
| it is guaranteed | The input promises it; do not check |
| the sum of n over all test cases | Total size of all tests together |
| inclusive | Ends count: [l, r] has l and r |
| exclusive | Ends do not count |
| respectively | In the order listed before |
| floor / ceiling | Round down / up: ⌊7/2⌋ = 3, ⌈7/2⌉ = 4 |

**Moves, grids and graphs**

| Word | Precise meaning |
|---|---|
| operation | 1 allowed move; read what it may change |
| query | A request to answer or apply, 1 by 1 |
| swap | Exchange 2 elements |
| grid of size n × m | n rows, m columns; cell (i, j) is row i, column j |
| side-adjacent | Share a side: up to 4 neighbours, no diagonals |
| vertex / edge | A point / a link between 2 points |
| undirected | An edge works both ways |
| connected | A path joins every 2 vertices |
| tree | Connected, n vertices, n - 1 edges, no cycle |
| empty / non-empty | Length 0 / at least 1 |

> **Note:** If a formula is given, such as a_1 < a_2 < ... < a_n, the formula decides.
