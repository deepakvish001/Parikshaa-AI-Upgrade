Ek dairy lab aisa model train karti hai jo har doodh ke packet ko `K` classes mein se ek mein rakhta hai, taaze se kharab tak. Packet ke liye model `K` scores $z_1, \dots, z_K$ deta hai aur ek aur number $u$ jo batata hai ki use kitna yakeen hai. Loss aur uska gradient ek junior engineer ne haath se likha hai, aur tum review kar rahe ho.

`loss_and_slopes(Z, u, y)` ko ye **karna chahiye**. `Z` ka shape `(m, K)` hai, `m` packets mein se har ek ke scores ki ek row. `u` ka shape `(m,)` hai, aur `y` mein har packet ki sahi class hai, 0 se `K - 1` tak. Ek packet ke liye, natural log ke saath:

- Yakeen $s = \log(1 + \exp(u))$ hai.
- Class $k$ ka chance hai

$$p_k = \frac{\exp(s \, z_k)}{\sum_{j} \exp(s \, z_j)}$$

- Packet ka loss $-\log p_y$ hai.

Batch ka loss $L$ uske `m` packets par **mean** hai. Sahi class ke liye $e_k = p_k - 1$ aur baaki sab ke liye $e_k = p_k$ lo, to is packet ke liye $L$ ke slopes hain

$$\frac{\partial L}{\partial z_k} = \frac{s \, e_k}{m} \qquad \frac{\partial L}{\partial u} = \frac{1}{m} \cdot \frac{\exp(u)}{1 + \exp(u)} \cdot \sum_{k} e_k \, z_k$$

$L$, `Z` ke slopes ka array (shape `(m, K)`) aur `u` ke slopes ka array (shape `(m,)`) return karo. Ye formulas sahi hain, aur constraints jo bhi input dete hain, **har** input par jawab inki asli value se milna chahiye. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Pehle kuch sau steps tak numbers ek dheemi, exact jaanch se har digit mein milte hain. Phir ek akela packet apne poore batch ka loss `inf` ya `nan` kar deta hai, aur agle step se har weight `nan` hai. Learning rate chhota karne se sirf wo din aage khisakta hai. Kisi ne scores ko ek sabse badi value par kaat diya: `nan` chala gaya, par ab bahut galat packets ka loss zaroorat se kam aata hai.

Program chalta hai. **Galti dhoondo aur `loss_and_slopes` ko theek karo.**
