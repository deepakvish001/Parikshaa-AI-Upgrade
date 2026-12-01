Mr. Joseph school ke Annual Day ke banners paint karte hain. Har paint hone wale letter ke liye wo ek stencil kaat'te hain, aur `A` jaisa **capital** stencil `a` jaise **small** stencil se alag hai.

Har banner word ke liye wo ek sawaal poochhte hain: **is word me letter `c` kitni baar aata hai?** Sirf wahi exact letter gino: jab `c` `a` ho, to capital `A` nahi ginta.

Tumhe `t` lines milti hain, har ek me ek word aur ek letter `c`. Isse ek recursive function se likho, bina loop ke:

- `countFrom(s, i, c)` lautata hai ki `s[i], s[i + 1], ..., s[n - 1]` me `c` kitni baar aata hai.
- Base case `i == n` hai: kuch nahi bacha, to count 0 hai.
- Recursive case me, agar `s[i] == c` to 1 (warna 0) ko `countFrom(s, i + 1, c)` me jodo.
- Word ko index ke saath **reference se** bhejo (C++ me `const string&`), kabhi chhoti substring nahi.

Har line ka jawab `countFrom(s, 0, c)` hai. Ye 0 bhi ho sakta hai. Recursion zyada se zyada 5001 calls gehri jaati hai.
