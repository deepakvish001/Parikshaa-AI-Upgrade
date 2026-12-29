**Theek `n` atoms wale alag molecules gino jinme kisi atom ki `k` se zyada barabar branches na hon, modulo `998244353`.**

Molecule ek **head** atom se shuru hota hai. Baaki har atom theek ek atom se latka hai, koi loop nahi. Atoms `c` elements ke hain.

Ek atom se latke atoms ka **koi kram nahi**. Unme se har ek, apne neeche ki har cheez ke saath, us atom ki **branch** hai. Do branches **barabar** hain agar unke top atoms ka element same ho aur unse same branches, har ek utni hi baar, latki hon.

Har atom par **ek hi branch ki zyada se zyada `k` copies** ho sakti hain. Alag branches ki ginti par limit nahi.

Do molecules alag hain, jab tak heads ka element aur unki branches (har ek utni hi baar) same na hon.

`countMolecules(n, c, k)` likho (Python aur C me: `count_molecules`) jo ye ginti lautaye.
