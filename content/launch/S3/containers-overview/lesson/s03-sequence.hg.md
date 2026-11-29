**`vector` (C++) aur `ArrayList` (Java): badhne wala array.** Andar dono memory ka 1 block rakhte hain jisme items saath-saath baithe hain. Ise 2 numbers batate hain: **size** (kitne items rakhe hain) aur **capacity** (block me kitne slots hain). Index `v[i]` O(1) hai, kyunki address bas "start + i" hai.

**Ye kaise badhta hai.** Jab `push_back` block ko bhara hua paata hai, to wo bada block leta hai, har item ko usme copy karta hai, purana chhod deta hai, aur phir naya item likhta hai. Us ek push ka kharch O(n) hai. Par block 1 slot se nahi, ek factor se badhta hai. Doubling ke saath capacity 1, 2, 4, 8, 16 chalti hai, aur copy tabhi hoti hai jab size 2 ki power par pahunche. n pushes ke liye copies 1 + 2 + 4 + … judti hain, jo 2n se kam hai. To n pushes ka kul kharch O(n) hai: har push ka **amortised O(1)**. Ek akela push phir bhi dheema ho sakta hai; bahut saare pushes ka average O(1) hai.

Growth factor library par nirbhar hai. GCC ka `vector` double karta hai; kuch doosri libraries lagbhag 1.5 guna badhti hain. Java ka `ArrayList` lagbhag 1.5 guna badhta hai. 1 se bada koi bhi fixed factor amortised O(1) deta hai. Neeche ka dry run exact doubling wala hamara apna mini array use karta hai, taaki har kadam pakka ho.

**`reserve`.** Agar final size pata hai, to `v.reserve(n)` bulao (Java: `new ArrayList<>(n)` ya `ensureCapacity(n)`). Ye capacity kam se kam n kar deta hai, to n items tak dobara badhna nahi hota. Ye size **nahi** badalta: `reserve(5)` ke baad size abhi bhi 0 hai.

**Beech ka kaam O(n) hai.** Position i par `insert` ya `erase` ko i ke baad ke har item ko 1 slot khiskaana padta hai. Aage ki taraf ye saare n items hain. Jab ho sake, peeche ka use karo.

**`array<T, N>` (C++) aur `int[]` (Java)** ka size fix hai aur push hota hi nahi. Size pata ho to ye sabse halka chunaav hai. Java me `int[]` saadi values rakhta hai jinka default 0 hai, jabki `Integer[]` references rakhta hai jinka default `null` hai, aur us `null` ko unbox karna NullPointerException phenkta hai. Bade data ke liye `int[]` ya `long[]` lo.

**`deque` (C++): dono sire.** `push_front`, `push_back`, `pop_front` aur `pop_back` sab O(1) hain, aur `d[i]` bhi O(1) me chalta hai. Andar ye 1 block nahi, fixed-size blocks ka set hai, isliye indexing `vector` se thoda dheemi hai.

**`ArrayDeque` (Java): dono sire.** `addFirst`, `addLast`, `pollFirst`, `pollLast`, `peekFirst` aur `peekLast` amortised O(1) hain; ye ek circular array hai jo bharne par badhta hai. Isme `get(i)` nahi hai, aur ye `null` mana karta hai. Ise purani `Stack` class (synchronised, `Vector` par bani, dheemi) aur `LinkedList` (har item ka 1 node object, `get(i)` O(n) me, cache ka bura use) se behtar maano.

| Container | `[i]` | Peeche: jodo / hatao | Aage: jodo / hatao | Beech: insert / erase |
|---|---|---|---|---|
| `vector` (C++), `ArrayList` (Java) | O(1) | amortised O(1) | O(n) | O(n) |
| `deque` (C++) | O(1) | O(1) | O(1) | O(n) |
| `ArrayDeque` (Java) | nahi milta | amortised O(1) | amortised O(1) | nahi milta |
| `array<T, N>` (C++), `int[]` (Java) | O(1) | size fix | size fix | size fix |

**Hal kiya udaharan 1: marks ki list.** `reserve` ke baad 4 marks jodte hain, phir 99 index 1 par jaata hai (3 items khiskte hain), index 0 erase hota hai (har item khiskta hai), aur aakhri O(1) me hatta hai. Bache 3 marks ek fixed array me copy hokar jode jaate hain.
