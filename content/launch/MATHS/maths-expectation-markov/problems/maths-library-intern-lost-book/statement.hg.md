Ek library me `n` aisles hain jo `n - 1` raaston se judi hain, aur kisi bhi do aisles ke beech theek ek rasta hai. Ek intern ko ek lautayi hui kitaab wapas rakhni hai. Wo desk se shuru karta hai, jo aisle `1` hai.

Wo minute dar minute chalta hai. Jis minute ko wo aisle `v` me shuru karta hai, usme theek ek cheez hoti hai:

- `x[v]` percent probability se use shelf par sahi jagah mil jaati hai, aur us minute ke ant par kaam khatam;
- `y[v]` percent probability se librarian use bulata hai, aur minute ke ant par wo aisle `1` par hota hai;
- warna wo `v` se judi aisles me se ek par jaata hai, sabka chance barabar. Koi judi aisle na ho to wahin rehta hai.

**Kitaab rakhne tak ke minute ki expected (average) sankhya nikalo**, aakhri minute bhi ginkar. Use kuchh yaad nahi rehta, to har minute sirf us aisle par depend karta hai jahan wo hai.

Jawab ek fraction `p/q` hai. `p * q^-1 mod 998244353` print karo, jahan `q^-1` wo number hai jiske liye `q * q^-1 = 1 (mod 998244353)`. Tests aise hain ki modulo `998244353` me kabhi zero se division nahi hota.

Function `libraryMinutes(n, a, b, x, y)` likho (Python aur C me: `library_minutes`), jahan raasta `i`, `a[i]` aur `b[i]` ko jodta hai.
