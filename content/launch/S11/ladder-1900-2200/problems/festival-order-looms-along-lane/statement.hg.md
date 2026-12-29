`n` ghar ek tree banate hain, har ghar me ek loom hai; ghar `i` ka loom zyada se zyada `reach[i]` metre ki saree bun sakta hai. Har sawaal `(u, v, c)` me **sabse bada size `h` batao jiska order poora ho sake**, sirf `u` se `v` tak ke path wale looms se, dono sire shaamil. Size `0` bhi ho sakta hai.

- Ghar `1` root hai, aur baaki har ghar `i`, ghar `parent[i] < i` ke neeche juda hai.
- Step `c` wale **size** `h` ke order ko `h` alag looms chahiye, aur har loom theek `c × h` metre ki ek saree bunta hai.

Function `biggestOrder(n, parent, reach, questions)` likho (Python aur C me: `biggest_order`) jo har sawaal ke liye ek size lautaye.
