One-way network me point `1` se point `n` tak ke har path ki length ka square jodo.

`m` channels hain, aur channel `(u, v, w)` point `u` se point `v` tak **ek hi taraf** jaata hai, jahan `u < v`. Uski lambai `w` kilometre hai.

**Route** point `1` se point `n` tak channels ki ek chain hai. Do routes alag hain agar kisi bhi step par wo alag channel lete hain. Kul `L` kilometre wale route ko `L²` millilitre diesel chahiye.

**Saare routes ka kul diesel modulo `1000000007` return karo.** Agar koi route nahi hai, to jawab `0` hai.

Function `dieselSum(n, channels)` likho (Python aur C me: `diesel_sum`) jo wo lautaye.
