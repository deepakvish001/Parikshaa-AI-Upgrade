Dukaan mein `n` items hain. Har ek ka purana daam aur rupayon mein badlaav hai, jo negative bhi ho sakta hai. Uske baad `p` percent tax judta hai.

**Do functions likho.**
`vector<int> newPrices(const vector<int>& old, const vector<int>& change)` har item ke liye `old + change` deta hai, par **`1` se kam kabhi nahi**.
`vector<int> withTax(const vector<int>& prices, int p)` har daam mein `p` percent jodkar deta hai, poore rupaye tak **upar round** karke.

Program pehle `newPrices` ka result print karta hai, aur phir us result ka `withTax`.
