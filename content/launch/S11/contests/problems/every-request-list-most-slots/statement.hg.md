Ek observatory me ek hi bada telescope hai. Aaj raat ke liye desk par `n` observation requests padi hain. Request `i` ko `l_i` se `r_i` tak har minute telescope chahiye, **dono ends shaamil**. Do requests tabhi dono poori ho sakti hain jab unka koi minute common na ho.

Abhi pata nahi ki kaun si requests confirm hongi. **`n` requests ka koi bhi set confirmed list ban sakta hai**, khaali set bhi, to `2^n` possible lists hain. Kisi ek list ki *yield* uski un requests ki sabse badi ginti hai jo saari poori ki ja sakti hain.

**Saari `2^n` lists ki yields ka sum, modulo 998244353, batao.**

Times same hon tab bhi requests alag alag hain.

Function `totalOverLists(requests)` likho (Python aur C me: `total_over_lists`), jisme har request `(l, r)` hai.
