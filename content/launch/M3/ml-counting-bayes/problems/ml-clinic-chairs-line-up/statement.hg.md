Clinic par `n` patients wait kar rahe hain, sab alag log hain, aur doctor ke room ke bahar `k` number wali kursiyan hain. Har kursi par ek patient baithna chahiye, aur koi do kursiyon par nahi baith sakta.

Do ginti chahiye:

- **Line-ups**: order ka farq padta hai. Kursi 1 par Anu aur kursi 2 par Bala, ye kursi 1 par Bala aur kursi 2 par Anu se alag hai.
- **Groups**: order ka farq nahi padta. Sirf ye dekho ki kaun baitha hai, kis kursi par baitha hai ye nahi.

Jaise, 3 patients aur 2 kursiyon ke saath 6 line-ups hain par sirf 3 groups.

**`seat_counts(n, k)` likho.** Ise do whole numbers milte hain aur ye do whole numbers return karta hai: line-ups ki ginti, phir groups ki ginti.

Agar `k`, `n` se zyada hai, to saari kursiyan nahi bhar sakti, isliye dono ginti 0 hain. Agar `k` 0 hai, to ek hi tareeka hai, kisi ko na bithana, isliye dono ginti 1 hain.

Ginti mein sainkdon digits ho sakte hain aur wo **exact** honi chahiye. Python ke apne `int` ki koi size limit nahi hai, par NumPy integer ya float ki hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
