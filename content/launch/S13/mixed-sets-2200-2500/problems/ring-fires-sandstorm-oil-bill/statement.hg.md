**Report ke saare `n` numbers ke sum ki expected value batao, modulo `M = 998244353`.** Gol deewar par `n` fires jal rahi hain; fire `i` me `a[i]` litre tel. Fires `i` aur `i + 1` padosi hain, aur `n` aur `1` bhi.

Toofan fires ek ek karke bujhata hai jab tak koi na bache. Har baar agli fire jal rahi fires me se random chuni jaati hai, sabka chance barabar.

Fire bujhne se **theek pehle** uski **chain** lo: wo khud aur jalte padosiyon se dono directions me pahunchne wali saari fires. Unka tel kul `T` ho to report me `T²` (`T · T`) likho.

Value ek fraction `P / Q` hai; `x` lautao jahan `0 ≤ x < M` aur `x · Q ≡ P (mod M)`.

`expectedReport(a)` likho (Python aur C me: `expected_report`) jo `x` lautaye.
