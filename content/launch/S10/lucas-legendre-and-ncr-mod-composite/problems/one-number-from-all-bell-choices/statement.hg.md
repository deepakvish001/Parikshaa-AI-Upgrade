Ek mandir me `n` ghantiyan hain. `0` se `n` tak har `k` ke liye pujari ginta hai ki saath bajane ke liye `k` ghantiyan kitne tareekon se chuni ja sakti hain. Ye ginti `C(n, k)` hai. Phir wo in saari gintiyon ko guna karke ek bahut bada number banata hai:

`R = C(n, 0) · C(n, 1) · … · C(n, n)`

Ek prime `p` aur ek number `e` diye gaye hain. `R = p^E · M` likho, jahan `p`, `M` ko divide nahi karta.

**`E` batao, aur `M` ka modulo `p^e` remainder.**

Function `productRow(n, p, e)` likho (Python aur C me: `product_row`) jo `E` aur wo remainder lautaye.
