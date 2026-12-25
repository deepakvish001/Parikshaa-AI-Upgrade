Ek pahadi ilake me `n` gaon hain. Gaon `1` sabse upar hai. Baaki har gaon `v` se ek sadak uske **upar wale gaon** `parent[v]` tak jaati hai, to gaon ek tree banate hain. Gaon `u`, `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata hai; `v` khud bhi gina jaata hai. Dono ke beech sadkon ki ginti `steps(v, u)` hai.

Shuru me barf bilkul nahi hai. Phir `q` events ek-ek karke hote hain:

- `1 v x k`: gaon `v` par barf girna shuru hoti hai. **`v` ke neeche ke har gaon `u` par `x + k · steps(v, u)` cm nayi barf girti hai**, yaani door neeche zyada gehri.
- `2 v`: snow plough office ko **`v` ke neeche ke saare gaon (`v` samet) ki barf ki kul gehraai** chahiye, cm me.

Barf kabhi nahi pighalti. **Type 2 ke har event ka jawab do.**

Function `snowTotals(n, parent, events)` likho (Python aur C me: `snow_totals`) jo type 2 ke har event ke liye ek total lautaye.
