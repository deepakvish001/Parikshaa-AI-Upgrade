Ek tree me `n` aisles aur `n - 1` raaste hain. Tum ek kitaab rakhne ke liye aisle `1` se shuru karte ho. Jis minute ko tum aisle `v` me shuru karte ho, usme theek ek cheez hoti hai:

- `x[v]` percent probability se us minute ke ant par kaam khatam;
- `y[v]` percent probability se tumhe bulaya jaata hai, aur minute ke ant par tum aisle `1` par hote ho;
- warna `v` se judi aisles me se ek par jaate ho, sabka chance barabar. Koi judi aisle na ho to wahin rehte ho.

**Kitaab rakhne tak ke minutes ki expected (average) value nikalo**, aakhri minute bhi ginkar. Har minute sirf us aisle par depend karta hai jahan tum ho.

Jawab fraction `p/q` hai. `p * q^-1 mod 998244353` print karo, jahan `q^-1` wo number hai jiske liye `q * q^-1 = 1 (mod 998244353)`. Tests aise hain ki modulo `998244353` me kabhi zero se division nahi hota.

Function `libraryMinutes(n, a, b, x, y)` likho (Python aur C me: `library_minutes`), jahan raasta `i` `a[i]` aur `b[i]` ko jodta hai.
