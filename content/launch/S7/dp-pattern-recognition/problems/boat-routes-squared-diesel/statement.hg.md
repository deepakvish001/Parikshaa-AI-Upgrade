Ek machhli pakadne wali naav bandargah `1` se fishing ground `n` tak jaati hai. Raaste me buoys hain, jinke number behaav ki disha me hain. Naav sirf `m` nishaan wale channels use kar sakti hai, aur channel `(u, v, w)` point `u` se point `v` tak **ek hi taraf** jaata hai, jahan `u < v`. Uski lambai `w` kilometre hai.

**Route** point `1` se point `n` tak channels ki ek chain hai. Do routes alag hain agar kisi bhi step par wo alag channel lete hain. Engine bahut diesel khata hai: kul `L` kilometre wale route ko `L²` millilitre diesel chahiye.

Cooperative har route ek baar aazmana chahti hai.

**Saare routes ka kul diesel batao, modulo `1000000007`.** Agar koi route nahi hai, to jawab `0` hai.

Function `dieselSum(n, channels)` likho (Python aur C me: `diesel_sum`) jo wo lautaye.
