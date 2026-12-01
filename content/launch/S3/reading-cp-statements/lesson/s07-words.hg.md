Har shabd ka statement me 1 pakka matlab hai. Inhe syntax ki tarah yaad karo.

**Array ya string ke hisse**

| Shabd | Sahi matlab |
|---|---|
| subarray | Lagaataar hissa: a_l, ..., a_r |
| substring | String ka lagaataar hissa |
| subsequence | Kuch elements hatao, kram rakho; lagaataar zaroori nahi |
| subset | Elements ka koi bhi chunaav; kram matter nahi |
| segment | Subarray [l, r], ya l se r tak ke numbers |
| prefix | 1st element se shuru |
| suffix | Aakhri element par khatam |
| adjacent | Bagal-bagal: i aur i + 1 |
| consecutive | Bina gap: positions 4, 5, 6 ya values 7, 8, 9 |
| cyclic shift | 1st element ko ant me le jao |

**Ginti aur tulna**

| Shabd | Sahi matlab |
|---|---|
| at most k | ≤ k |
| at least k | ≥ k |
| exactly k | = k |
| does not exceed | ≤ |
| strictly | Baraabari nahi: "strictly greater" yaani > |
| distinct | Alag-alag |
| pairwise distinct | Har 2 elements alag |
| occurrence | Value ka 1 baar aana |
| frequency | Value kitni baar aati hai |
| minimum number of operations | Sabse kam moves; 0 bhi ho sakta hai |

**Kram**

| Shabd | Sahi matlab |
|---|---|
| increasing | Aksar strict: har agla bada |
| non-decreasing | Har agla ≥; baraabar padosi allowed |
| decreasing | Aksar strict: har agla chhota |
| non-increasing | Har agla ≤ |
| sorted | Non-decreasing, jab tak kuch aur na kaha ho |
| lexicographically smaller | Dictionary kram: 1st alag position faisla kare; prefix chhota hota hai |
| lexicographically smallest | Us kram me sabse pehla |
| permutation of length n | 1 se n tak har number theek ek baar |
| palindrome | Dono taraf se ek jaisa |
| 1-indexed | Positions 1 se shuru |

**Numbers**

| Shabd | Sahi matlab |
|---|---|
| integer | Poora number; negative ya 0 bhi |
| positive | > 0 |
| non-negative | ≥ 0 |
| divisor | d, x ko baant de: x mod d = 0 |
| multiple | m mod k = 0 |
| divisible by | x mod d = 0 |
| parity | Even ya odd |
| prime | Theek 2 divisors; 1 prime nahi |
| coprime | gcd 1 hai |
| modulo 10^9 + 7 | 1000000007 se bhaag ke baad bacha remainder chhapo |

**Output aur vaade**

| Shabd | Sahi matlab |
|---|---|
| print any | Koi bhi sahi jawab; checker jaanchta hai |
| if there are multiple answers | "print any" jaisa, jab tak ek ka naam na le |
| if it is impossible | Aksar -1 ya NO chhapo |
| in any case | YES, yes, yEs sab chalte hain |
| it is guaranteed | Input ka vaada; jaanchna nahi |
| the sum of n over all test cases | Saare tests ka milkar total size |
| inclusive | Kinaare gine jaate: [l, r] me l aur r |
| exclusive | Kinaare nahi gine jaate |
| respectively | Pehle diye kram me |
| floor / ceiling | Neeche / upar round: ⌊7/2⌋ = 3, ⌈7/2⌉ = 4 |

**Moves, grids aur graphs**

| Shabd | Sahi matlab |
|---|---|
| operation | 1 allowed move; padho ki ye kya badal sakta hai |
| query | Jawab dene ya laagu karne ki maang, 1-1 karke |
| swap | 2 elements ki adla-badli |
| grid of size n × m | n rows, m columns; cell (i, j) yaani row i, column j |
| side-adjacent | Side share karein: zyaada se zyaada 4 padosi, diagonal nahi |
| vertex / edge | Ek point / 2 points ke beech link |
| undirected | Edge dono taraf chalti hai |
| connected | Har 2 vertices ko raasta jodta hai |
| tree | Connected, n vertices, n - 1 edges, koi cycle nahi |
| empty / non-empty | Length 0 / kam se kam 1 |

> **Note:** Formula diya ho, jaise a_1 < a_2 < ... < a_n, to formula faisla karta hai.
