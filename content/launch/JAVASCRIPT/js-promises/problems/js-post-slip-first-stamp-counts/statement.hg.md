**`makeSlip()` likho**, ek aisi slip jiska pehla faisla hi aakhri ho, chahe wo faisla "doosre promise ke peeche chalo" ho aur jawab abhi aaya na ho. Wo ek object return karta hai jisme:

- `promise`: slip ka promise.
- `resolve(x)`: `x` number ya promise hai. Number `promise` ko usi se fulfil karta hai. Promise ho to `promise` uske peeche chalta hai.
- `reject(r)`: `promise` ko `r` se reject karta hai.
- `state()`: `"empty"` agar abhi koi call accept nahi hua, `"waiting"` jab tak wo ek na-settle promise ke peeche hai, `"kept"` fulfil hone par, `"returned"` reject hone par.

`resolve` aur `reject` call accept hone par `true` aur ignore hone par `false` return karte hain. Ek accepted call ke baad har call ignore hoti hai. Ye tab bhi sach hai jab slip abhi wait kar rahi ho.

Tumhare function ke aas paas ka program slips aur doosre offices ke promises banata hai, unhe settle karta hai, aur state poochhne se pehle saara pending promise kaam khatam hone deta hai.
