Control tower ke paas ek radio frequency par `n` flights ki list hai. Flight `k` ka call sign `s_k` hai: 1 se 8 characters, har ek uppercase letter ya digit. Do alag flights ka call sign same ho sakta hai.

Ek call sign ko in teen tarah ki ek **galti** se doosre me badla ja sakta hai:

- theek ek character ko kisi alag character me badal do;
- do padosi characters ko swap karo jo alag hon;
- theek ek character gira do (to lengths me 1 ka farak hota hai).

Do flights ek **risky pair** hain agar ek galti ek ke call sign ko doosre ke call sign me badal de. Bilkul same call sign wali do flights risky pair nahi hain (tower unhe alag se sambhalta hai).

**Flights ke risky pairs gino.** Har pair ek hi baar gina jaata hai, chahe unke call signs kai galtiyon se jud sakte hon.

Function `closeCalls(signs)` likho (Python aur C me: `close_calls`) jo risky pairs ki ginti lautaye.
