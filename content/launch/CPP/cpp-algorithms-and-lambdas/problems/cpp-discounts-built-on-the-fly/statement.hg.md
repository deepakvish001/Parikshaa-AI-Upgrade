**Class `Shop` likho.** **Offer** ek price leta hai aur dene wali price deta hai. Offers ke number `1, 2, 3, …` banne ke order mein hain. Dukaan ka ek **festival rate** bhi hai, percent jo `0` se shuru hota hai. "`p` percent off" matlab `price - price * p / 100`, integer division. Pehle chhe methods har ek naya offer banate hain:

- `flat(x)`: `x` rupaye kam karta hai, par `0` se neeche nahi jaata.
- `frozen()`: festival rate **jo abhi hai** wo off karta hai, aur baad mein kabhi nahi badalta.
- `live()`: festival rate **jo bill bante waqt hai** wo off karta hai.
- `chain(i, j)`: offer `i`, phir uske result par offer `j`.
- `first(k, i)`: apne pehle `k` bills tak offer `i` jaisa kaam karta hai; uske baad price waisi hi rehti hai.
- `copyOf(i)`: offer `i` jaisa hi.

`chain`, `first` aur `copyOf` purane offers ko **abhi ki haalat mein** lete hain, jitne uses kharch ho chuke hain unke saath. Uske baad purana aur naya apne uses alag alag ginte hain. `setRate(p)` festival rate badalta hai, aur `long long bill(i, price)` offer `i` ko ek baar use karta hai.
