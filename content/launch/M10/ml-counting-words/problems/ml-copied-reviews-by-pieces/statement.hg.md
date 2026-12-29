Character **pieces** aur MinHash signatures se lagbhag copy kiye reviews pakdo.

Review ko `k` saath saath characters (spaces samet) ke har run mein kaato (`k` se chhota ho to ek piece, poora review). Dohraaya piece **ek baar** gina jaata hai. Piece sets $S$, $T$ ki asli samaanta

$$J = \frac{|S \cap T|}{|S \cup T|}$$

Har review ko `m` numbers ka **signature** bhi milta hai. Taiyaar `piece_number(piece, p)` 0 se $p - 1$ tak number $x$ deta hai:

$$\text{sig}_i = \min_{x} \; \big( (a_i \cdot x + b_i) \bmod p \big)$$

Samaanta ka estimate un `m` entries ka hissa hai jo dono signatures mein barabar hain.

**`copied_pairs(texts, k, a, b, p, need)` likho.** `texts` strings ki list; `a`, `b` integer arrays `(m,)`. Un saare pairs `i < j` ke tuples `(i, j, estimate, J)` return karo jinke signatures **kam se kam `need`** entries mein milte hain, `i` phir `j` se order, 0 se numbered. `J` pieces se hi nikaalo, unke numbers se nahi.
