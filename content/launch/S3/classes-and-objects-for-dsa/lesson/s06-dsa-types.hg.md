3 chhote types DSA code ka bada hissa sambhaalte hain:

| Type | Fields | Kahan milta hai |
|---|---|---|
| `Node` | ek value aur `next` (ya `left` aur `right`) | linked lists, trees, tries |
| `Edge` | `u`, `v` aur weight `w` | edge lists, spanning trees, shortest paths |
| `Point` | `x`, `y` (ya `row`, `col`) | geometry, grids, board par BFS |

C++ me Node ka link pointer hai, `Node* next`; node `new` se aata hai aur baad me `delete` karna padta hai. Java me `Node next` pehle se reference hai, khaali link `null` hai, aur garbage collector bekaar nodes chhuda deta hai. Edge saada data hai: `struct` ya `record`.

**Hal kiya udaharan 2: Nodes ki linked list aur Edges ka graph.** 10, 20 aur 30 ko aage daalne par har naya node purane head ki taraf ishaara karta hai, to list 30, 20, 10 padhti hai aur jod 60 hai. Phir 4 vertices wala graph 4 edges ki tarah rakha jaata hai. 1 pass dono sire `degree` me aur weight `total` me jodta hai: 4 + 7 + 2 + 5 = 18, degrees 2, 2, 3 aur 1.

> **Note:** 10^6 nodes par har node ke liye `new` dheema hai, aur har Java object me lagbhag 12 se 16 bytes ka chhupa header hota hai. Isi wajah se aage ke chapters bade trees arrays me rakhte hain.
