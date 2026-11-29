3 chhote types DSA code ka bada hissa sambhaal lete hain:

| Type | Fields | Kahan milta hai |
|---|---|---|
| `Node` | ek value aur ek link: `next` (ya `left` aur `right`) | linked lists, trees, tries |
| `Edge` | `u`, `v`, aur weight `w` | edge lists, minimum spanning tree, shortest paths |
| `Point` | `x`, `y` (ya `row`, `col`) | geometry, grids, board par BFS |

**Node** dusre Node ki taraf ishaara karta hai. C++ me link pointer hai, `Node* next`, aur naya node `new Node(...)` se aata hai; program ko baad me use `delete` karna padta hai. Java me field `Node next` pehle se reference hai, khaali link `null` hai, aur garbage collector un nodes ko chhuda deta hai jinki taraf koi ishaara nahi karta.

**Edge** saada data hai, to C++ ka aggregate init wala `struct` ya Java ka `record` iske liye badhiya hai. **Point** ko aksar 1 ya 2 methods milte hain, jaise `dist2()`.

**Hal kiya udaharan 2: Nodes ki linked list aur Edges ka graph.** Pehla hissa khaali list ke aage 10, 20 aur 30 daalta hai. Har naya node purane head ki taraf ishaara karta hai aur naya head ban jaata hai, to list 30, 20, 10 padhti hai, aur `head` se `next` ke saath chalne par jod 60 aata hai. Dusra hissa 4 vertices wale graph ko 4 edges ki tarah rakhta hai. Edges par 1 pass dono siron ko `degree` me aur weight ko `total` me jodta hai: 4 + 7 + 2 + 5 = 18, aur degrees 2, 2, 3 aur 1 hain.

> **Note:** Jab 10^6 nodes hon to har node ke liye `new` dheema hai, aur har Java object lagbhag 12 se 16 bytes ka chhupa header saath rakhta hai. Isi wajah se aage ke chapters bade trees ko saade arrays me rakhte hain. Seekhne aur chhote inputs ke liye objects saaf aur theek hain.
