Ek hostel office ko aisa model chahiye jo shikayat ko urgent (1) ya nahi (0) bataye. Shikayat `d` numbers ki ek row $x$ hai jo uske shabdon se bani hai. Lab random batches aur **dropout** ke saath train karti hai: har step mein kuch features poore batch ke liye band kar diye jaate hain. Ek junior engineer ne training likhi hai, aur aap use review kar rahe ho.

`Dice(seed)` aur `sigmoid(z)` $= \frac{1}{1 + \exp(-z)}$ sahi hain aur waise hi rahenge. `Dice` ek chhota random generator hai: `draw(k)` agle `k` numbers return karta hai, har ek kam se kam 0 aur 1 se kam. Ek hi seed hamesha numbers ki ek hi dhaara (stream) deta hai.

`train(X, y, w, b, lr, rate, size, steps, seed)` ko ye **karna chahiye**. Training ke saare random numbers **ek** hi stream se aate hain, `Dice(seed)` wali, ek ke baad ek, bina kuch chhode aur bina dohraye. `steps` steps mein se har ek mein:

- Stream ke agle `size` numbers $u$ lo. Har ek se ek shikayat chuni jaati hai: number $\lfloor u \cdot n \rfloor$, 0 se ginkar. Ek hi shikayat kai baar aa sakti hai, aur tab wo har baar gini jaati hai.
- Agle `d` numbers lo, har feature ke liye ek, kram mein. Feature $j$ is step mein **chalu** hai jab uska number kam se kam `rate` ho; warna wo band hai.
- Chuni hui rows mein band features ki jagah 0 rakho aur chalu features ko $1 - \text{rate}$ se divide karo. Aisi row ko $\tilde{x}$ kaho.
- $p_i = \text{sigmoid}(\tilde{x}_i \cdot w + b)$ ke saath dono ko saath khiskao, jahan sum `size` chunaavon par chalta hai aur $lr$ learning rate hai:

$$w \leftarrow w - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i) \, \tilde{x}_i \qquad b \leftarrow b - \frac{lr}{\text{size}} \sum_{i} (p_i - y_i)$$

Aakhri `w`, aakhri `b` aur `picked` return karo, jo `n` shikayaton mein se har ek ke liye batata hai ki wo kitni baar chuni gayi. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Sainkdon steps ke baad bhi kuch weights bilkul apni shuruaati value par hain, aakhri digit tak. Kuch shikayatein sainkdon baar chuni gayi aur zyadatar ek baar bhi nahi. Doosra seed doosri shikayatein aur doosre weights chhod deta hai, par haal wahi rehta hai. Ek step ki training sahi hai.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.**
