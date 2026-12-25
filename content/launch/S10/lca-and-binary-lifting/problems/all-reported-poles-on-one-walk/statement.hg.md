Ek sheher ki power lines `n` poles ko ek tree me jodti hain. Pole `1` substation par hai, aur baaki har pole `i` pole `parent[i]` se juda hai.

Lineman ko check karne ke liye poles ki ek list milti hai. Wo kisi bhi pole se shuru aur kisi bhi pole par khatam kar sakta hai, par **ek hi line par do baar kabhi nahi chalega**. **Har list ke liye batao: kya aisa ek hi walk list ke har pole se guzar sakta hai?** Walk un poles se bhi guzar sakta hai jo list me nahi hain, aur listed poles kisi bhi order me aa sakte hain.

Function `onOneRoute(n, parent, lists)` likho (Python aur C me: `on_one_route`) jo har list ka jawab de.
