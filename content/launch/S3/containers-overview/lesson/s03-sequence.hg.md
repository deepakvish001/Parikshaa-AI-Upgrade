**`vector` (C++) aur `ArrayList` (Java): badhne wala array.** Andar dono memory ka 1 block rakhte hain jisme items saath-saath baithe hain. Ise 2 numbers batate hain: **size** (kitne items rakhe hain) aur **capacity** (block me kitne slots hain). `v[i]` O(1) hai, kyunki address bas "start + i" hai.

**Ye kaise badhta hai.** Jab `push_back` block ko bhara hua paata hai, to wo bada block leta hai, har item usme copy karta hai, purana chhod deta hai, aur phir naya item likhta hai. Us push ka kharch O(n) hai. Par block 1 slot se nahi, ek factor se badhta hai. Doubling ke saath capacity 1, 2, 4, 8, 16 chalti hai, aur copies tabhi hoti hain jab size 2 ki power par pahunche. n pushes ke liye copies 1 + 2 + 4 + … judti hain, jo 2n se kam hai. To n pushes ka kul kharch O(n) hai: har push ka **amortised O(1)**. Ek akela push phir bhi dheema ho sakta hai; average O(1) hai.

Factor library par nirbhar hai: GCC ka `vector` double karta hai, kuch libraries lagbhag 1.5 guna badhti hain, aur Java ka `ArrayList` lagbhag 1.5 guna badhta hai. 1 se bada koi bhi fixed factor amortised O(1) deta hai. Dry run exact doubling wala hamara apna mini array use karta hai, taaki har kadam pakka ho.

**`reserve`.** Final size pata ho to `v.reserve(n)` bulao (Java: `new ArrayList<>(n)`). n items tak dobara badhna nahi hota. Ye size **nahi** badalta: `reserve(5)` ke baad size abhi bhi 0 hai.

**Beech ka kaam O(n) hai.** Position i par `insert` ya `erase` i ke baad ke har item ko 1 slot khiskaata hai. Aage ki taraf ye saare n items hain.

**`array<T, N>` (C++) aur `int[]` (Java)** ka size fix hai aur push nahi hota. Size pata ho to ye sabse halka chunaav hai. Java me `int[]` saadi values rakhta hai jo 0 se shuru hoti hain; `Integer[]` references rakhta hai jo `null` se shuru hote hain, aur `null` ko unbox karna NullPointerException phenkta hai.

**`deque` (C++): dono sire.** `push_front`, `push_back`, `pop_front` aur `pop_back` O(1) hain, aur `d[i]` bhi O(1) hai. Andar ye fixed-size blocks ka set hai, isliye indexing `vector` se thodi dheemi hai.

**`ArrayDeque` (Java): dono sire.** `addFirst`, `addLast`, `pollFirst` aur `pollLast` ek circular array par amortised O(1) hain jo bharne par badhta hai. Isme `get(i)` nahi hai aur ye `null` mana karta hai. Ise purane `Stack` (synchronised, dheema) aur `LinkedList` (har item ka 1 node object, `get(i)` O(n) me) se behtar maano.

| Container | `[i]` | Peeche: jodo / hatao | Aage: jodo / hatao | Beech: insert / erase |
|---|---|---|---|---|
| `vector` (C++), `ArrayList` (Java) | O(1) | amortised O(1) | O(n) | O(n) |
| `deque` (C++) | O(1) | O(1) | O(1) | O(n) |
| `ArrayDeque` (Java) | nahi milta | amortised O(1) | amortised O(1) | nahi milta |
| `array<T, N>` (C++), `int[]` (Java) | O(1) | size fix | size fix | size fix |

**Hal kiya udaharan 1: marks ki list.** `reserve` ke baad 4 marks jodte hain, 99 index 1 par jaata hai (3 items khiskte hain), index 0 erase hota hai (har item khiskta hai), aur aakhri O(1) me hatta hai. Bache 3 marks ek fixed array me jaakar jode jaate hain.
