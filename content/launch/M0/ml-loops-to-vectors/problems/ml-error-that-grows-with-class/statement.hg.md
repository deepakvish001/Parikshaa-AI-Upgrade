**Bug dhoondho.** Ek program exam se pehle har bachche ke marks ka guess lagata hai. Exam ke baad humein ek number chahiye jo bataye ki guess kitne galat the, yaani **mean squared error**: har bachche ke liye guess minus sach lo, uska square karo, aur saare `n` bachchon par average lo.

$$E = \frac{1}{n}\sum_{i=1}^{n} (g_i - y_i)^2$$

Yahan $g_i$ bachche $i$ ka guess hai aur $y_i$ bachche $i$ ka sach wala mark. Guess ekdum sahi hon to jawab 0 hai.

Kisi ne `mean_squared_error(guess, truth)` pehle se likh rakha hai; wo tumhare editor mein hai. Wo kabhi error message dekar nahi rukta. Par dekho wo kya karta hai:

- Class mein ek hi bachcha ho to jawab sahi hai.
- Teen bachchon ki class mein guess `10 20 30` aur sach wale marks `10 20 30` par jawab `133.333333` aata hai. Aana `0` chahiye.
- Jab sab bachchon ka guess same ho aur sach wala mark bhi same ho, to jawab phir sahi aata hai.

**`mean_squared_error(guess, truth)` ko theek karo** taaki wo har class ke liye mean squared error, yaani ek number, return kare. `guess` ka shape `(n, 1)` hai, kyunki guess wala program ek column ki table deta hai. `truth` ka shape `(n,)` hai, numbers ki seedhi list. Function ke aas paas ka program sahi hai: use mat badlo.
