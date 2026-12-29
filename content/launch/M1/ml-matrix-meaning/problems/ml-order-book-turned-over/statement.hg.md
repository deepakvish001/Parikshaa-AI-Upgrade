Table ka transpose lautao aur batao ki wo khud table ke barabar hai ya nahi.

`book` me har **row** ek customer aur har **column** ek garment hai; cell me order kiye pieces hain. Humein har garment ki ek row aur har customer ka ek column chahiye. Purani table $B$ aur nayi $C$ ho to har $i$, $j$ ke liye

$$C_{ji} = B_{ij}$$

Yaani row 1 column 1 ban jaati hai. Nayi table **transpose** hai, likhte hain $B^{\top}$.

**`turn_over(book)` likho.** `book` shape `(m, k)` ka poore numbers ka array hai.

**Do cheezein return karo:**

- palti hui table, shape `(k, m)`;
- `True` agar wo `book` **jaisi hi table** hai (same shape aur har cell me same number), warna `False`.

`book` ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
