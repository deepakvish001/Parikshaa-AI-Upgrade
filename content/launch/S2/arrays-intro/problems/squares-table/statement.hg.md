Indore ke ek school me Sports Day par PT teacher, Mr. Sandhu, ek bada drill plan karte hain. Block number `k` students ka ek square hai: `k` rows, har row me `k` students, to block `k` me `k × k` students hain. Block 1 me 1 student, block 2 me 4, block 3 me 9, aur aise hi, block `n` tak.

Students unse baar-baar ek hi tarah ka sawaal poochhte hain: "Block `k` me kitne students hain?" Wo har baar guna nahi karna chahte. Wo ek baar table likhte hain aur har jawab usi se padhte hain.

**Blocks 1 se `n` tak ke squares ki table banao, phir `q` sawaalon ke jawab table se do.**

Do functions likho:

- `fillSquares(sq)` ko size `n` ka array `sq` milta hai, aur ye box `i` me block `i + 1` ke students ki ginti bharta hai, yaani `(i + 1) × (i + 1)`;
- `kthSquare(sq, k)` block `k` ke students ki ginti table se padh kar lautata hai.

Block numbers 1 se shuru hote hain, par boxes 0 se: block `k` box `k - 1` me hai.

Ek square `100000 × 100000 = 10000000000` jitna bada ho sakta hai, jo 32-bit `int` me **nahi** aata. C++ me `long long` aur Java me `long` lo.
