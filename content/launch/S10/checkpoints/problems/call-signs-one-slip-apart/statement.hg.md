Flights ke wo pairs gino jinke call signs me ek galti ka farak ho.

- `n` flights hain. Flight `k` ka call sign `s_k`: 1 se 8 characters, uppercase letters ya digits. Do flights ka sign same ho sakta hai.
- Ek **galti** me se koi ek:
  - theek ek character ko alag character banao;
  - do alag padosi characters swap karo;
  - theek ek character gira do (length me 1 ka farak).
- Pair **risky** hai agar ek galti ek sign ko doosre me badal de. Bilkul same signs risky nahi.

**Risky pairs gino.** Har flight pair ek hi baar, chahe kai galtiyon se jude.

Function `closeCalls(signs)` likho (Python aur C me: `close_calls`) jo ginti lautaye.
