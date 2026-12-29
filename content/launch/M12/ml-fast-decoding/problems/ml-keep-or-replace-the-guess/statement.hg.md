Chhote model ke guesses bade model se check karo taaki text me theek bade model wali chances hon (speculative sampling).

`V` tokens ki vocabulary par `B` requests hain. Har request aur position $i$ (0 se) ke liye:

- $p_i$ bade model ki chances hain, whole-number **weights** `P[b, i]` me; row ke sum se bhaag do. Aisi `k + 1` rows hain.
- $q_i$ chhote model ki chances hain, `Q[b, i]` se usi tarah. `k` rows hain.
- `guess[b, i]` $q_i$ se draw hua token $x_i$ hai; `Q` me uska weight kabhi 0 nahi.
- `u[b, i]` 0 se shuru, 1 se chhota random number hai.

Positions order me dekho. Guess $x_i$ **rakha** jaata hai jab

$$u_i < \min\left(1, \frac{p_i(x_i)}{q_i(x_i)}\right)$$

Pehle na rakhe guess par ruko; baad wale phenk do. Phir ek aur token draw hota hai:

- position $i$ par refusal ke baad, saare tokens $j$ par **bache hue** $\max(p_i(j) - q_i(j), 0)$ se, uske sum se bhaag dekar;
- saare `k` guesses rakhe gaye hon to aakhri row $p_k$ se.

Is draw me `r[b]` lagta hai: wo pehla token lo jiska running sum (token 0 se, khud samet) `r[b]` **se bada** ho.

**`check_guesses(P, Q, guess, u, r)` likho.** Shapes: `(B, k + 1, V)`, `(B, k, V)`, `(B, k)`, `(B, k)` aur `(B,)`. `(B,)` shape ke teen arrays return karo: kitne guesses rakhe, ant me draw hua token, aur us aakhri draw me uski chance. Inputs ko mat badalna.
