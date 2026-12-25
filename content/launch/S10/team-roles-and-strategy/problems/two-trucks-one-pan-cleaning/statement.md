A trading team has one weighing scale and two trucks: an **onion** truck with `n` lots and a **potato** truck with `m` lots. The lots of one truck can only be taken out in their given order. The team may mix the two trucks in any way.

Weighing a lot takes `d` minutes, and it must end at minute `c` or earlier, where `d` and `c` belong to that lot. When the next lot comes from the **other** truck than the lot before it, the pan must first be cleaned for `s` minutes. The very first lot needs no cleaning. The scale starts at minute `0`.

**Find the earliest minute by which all lots can be weighed, with every lot on time.** Print `-1` if this is not possible.

Write the function `cleanFinish(s, a, b)` (in Python and C: `clean_finish`). `a` and `b` hold the onion and potato lots as pairs `(d, c)`, first lot first. In C they come as arrays `da`, `ca`, `db`, `cb`.
