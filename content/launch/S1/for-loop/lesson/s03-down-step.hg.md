Teeno hisse kuch bhi ho sakte hain jo samajh me aaye:

- **Neeche:** `for (int i = n; i >= 1; i--)` n, n − 1, …, 1 jaata hai. Shart `>=` aur badlaav `--` ho jaata hai.
- **Step:** `for (int i = 0; i <= n; i += 5)` 0, 5, 10, … n se upar na jaane wali aakhri value tak jaata hai.
- **Kahin se bhi shuru:** `for (int i = 10; i <= 20; i++)`.

Udaharan 2 n = 20 ke liye pehle do karta hai. Doosri line `0 5 10 15 20` hai: 20 shamil hai kyunki `20 <= 20`.

**Jaal:** aisi shart jo kabhi jhooth na ho. `for (int i = 1; i != 10; i += 2)` 1, 3, 5, 7, 9, 11, … jaata hai aur 10 ko hamesha laangh jaata hai. Loop ki shart ke liye `!=` ki jagah `<` ya `<=` behtar; step ant ke paar kood jaaye tab bhi ye ruk jaate hain.
