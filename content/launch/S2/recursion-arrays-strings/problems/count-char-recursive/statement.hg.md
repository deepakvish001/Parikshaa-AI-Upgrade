Tumhe `t` lines milti hain, har ek me ek word aur ek letter `c`. **Word me letter `c` kitni baar aaya hai?** Sirf bilkul wahi letter gino: `c` agar `a` hai to capital `A` nahi ginta, kyunki **capital** letter jaise `A` **small** `a` se alag hai.

Ise ek recursive function se likho, bina loop ke:

- `countFrom(s, i, c)` lautata hai ki `s[i], s[i + 1], ..., s[n - 1]` me `c` kitni baar aata hai.
- Base case `i == n` hai: kuch nahi bacha, to count 0 hai.
- Recursive case me, agar `s[i] == c` to 1 (warna 0) ko `countFrom(s, i + 1, c)` me jodo.
- Word ko index ke saath **reference se** bhejo (C++ me `const string&`), kabhi chhoti substring nahi.

Har line ka jawab `countFrom(s, 0, c)` hai. Ye 0 bhi ho sakta hai. Recursion zyada se zyada 5001 calls gehri jaati hai.
