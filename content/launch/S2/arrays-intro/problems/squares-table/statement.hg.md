**Blocks 1 se `n` ke squares ki table banao, phir `q` sawaalon ke jawab usse do.**

Block `k` me `k × k` students hain: block 1 me 1, block 2 me 4, block 3 me 9, aur aise hi.

Do functions likho:

- `fillSquares(sq)` ko size `n` ka array `sq` milta hai aur ye box `i` me `(i + 1) × (i + 1)` bharta hai;
- `kthSquare(sq, k)` block `k` ke students ki ginti table se padhkar return karta hai.

Block numbers 1 se hain par boxes 0 se: block `k` box `k - 1` me hai.

Square `100000 × 100000 = 10000000000` jitna bada ho sakta hai, jo 32-bit `int` me **nahi** aata. C++ me `long long`, Java me `long` lo.
