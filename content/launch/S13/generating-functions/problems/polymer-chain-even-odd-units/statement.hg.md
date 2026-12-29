**Theek `n` units wali wo alag chains gino jo parity ke niyam maanti hain, modulo `998244353`.** `n` me se har jagah par ek unit lagta hai. Unit types ke teen group hain:

- `a` **paired** types: har ek even baar lagna chahiye (0 baar bhi chalega);
- `b` **single** types: har ek odd baar lagna chahiye;
- `c` **free** types: har ek kitni bhi baar lag sakta hai.

Saare `a + b + c` types alag hain. Ek type ke units ek jaise dikhte hain. Do chains alag hain agar kisi jagah type alag ho. Dusre sire se padhi chain alag chain hai, jab tak types ki line wahi na ho.

`countChains(n, a, b, c)` likho (Python aur C me: `count_chains`) jo ye ginti lautaye.
