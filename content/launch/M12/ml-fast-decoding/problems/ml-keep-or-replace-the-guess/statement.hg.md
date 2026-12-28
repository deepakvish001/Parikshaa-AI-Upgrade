Ek chhota, tez model agle `k` tokens ka andaza lagata hai; phir bada model ek hi call mein sabko dekhta hai. Kuch andaze rakhe jaate hain, aur pehla kharab andaza badal diya jaata hai. Sahi se karo to text ke chances bilkul wahi hain jo akele bade model ke hote.

`B` alag requests hain, `V` tokens ki vocabulary par. Har request aur har position $i$ (0 se) ke liye:

- $p_i$ bade model ke chances hain. Wo whole-number **weights** `P[b, i]` ke roop mein aate hain; row ke sum se divide karo. Aisi `k + 1` rows hain.
- $q_i$ chhote model ke chances hain, `Q[b, i]` se usi tarah. `k` rows hain.
- `guess[b, i]` wo token $x_i$ hai jo chhote model ne $q_i$ se nikala; `Q` mein uska weight kabhi 0 nahi hota.
- `u[b, i]` ek random number hai, 0 ya usse bada, par 1 se kam.

Positions ko kram mein dekho. Andaza $x_i$ **rakha** jaata hai jab

$$u_i < \min\left(1, \frac{p_i(x_i)}{q_i(x_i)}\right)$$

Jo pehla andaza na rakha jaaye, wahin ruko; baad ke saare andaze phenk diye jaate hain. Phir ek aur token nikala jaata hai:

- Position $i$ par refuse hone ke baad, **bache hisse** $\max(p_i(j) - q_i(j), 0)$ se, saare tokens $j$ par, uske sum se divide karke.
- Agar saare `k` andaze rakhe gaye, to aakhri row $p_k$ se.

Is draw mein number `r[b]` lagta hai: wo pehla token lo jiska chances ka running sum (token 0 se, khud ko mila kar) `r[b]` se **bada** ho.

**`check_guesses(P, Q, guess, u, r)` likho.** Shapes `(B, k + 1, V)`, `(B, k, V)`, `(B, k)`, `(B, k)` aur `(B,)` hain. `(B,)` shape ke teen arrays return karo: kitne andaze rakhe gaye, ant mein nikala token, aur is aakhri draw mein us token ka chance.

Saare models di hui tables se simulated hain. Inputs ko mat badalna.
