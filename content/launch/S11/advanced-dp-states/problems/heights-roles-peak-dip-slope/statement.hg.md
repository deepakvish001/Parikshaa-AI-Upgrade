Ek drama troupe me `n` dancers hain jinki heights `1, 2, ..., n` hain, sab alag. Wo ek line me khade hote hain. Line ke dono siron par ek chhota stool hai jo har dancer se chhota hai, to har dancer ke do padosi hote hain.

Poori line me har dancer ka teen me se ek role hota hai:

- `P` (**peak**): dono padosi chhote.
- `V` (**dip**): dono padosi lambe.
- `S` (**slope**): ek padosi chhota aur doosra lamba.

Director `n` length ki string `roles` deta hai. Iska `i`-th letter height `i` wale dancer ka chaha hua role hai: `P`, `V`, `S`, ya `?` agar koi bhi role chalega.

**Un `n` dancers ke orders gino jo string se match karte hain**, modulo `1000000007`.

Function `countLineups(n, roles)` likho (Python aur C me: `count_lineups`) jo ye ginti lautaye.
