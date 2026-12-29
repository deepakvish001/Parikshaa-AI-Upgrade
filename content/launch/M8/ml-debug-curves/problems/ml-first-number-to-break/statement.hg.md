Haath se likhe loss aur gradient mein **bug dhoondho** jo kuch inputs par `inf` ya `nan` ban jaate hain.

**`loss_and_slopes(Z, u, y)` ko** aise kaam karna chahiye. `Z` ka shape `(m, K)` hai, `m` samples ke `K` class scores. `u` ka shape `(m,)` hai, har ek ka sureness number, aur `y` mein sahi class hai, 0 se `K - 1` tak. Ek sample ke liye (natural logs):

- $s = \log(1 + \exp(u))$.
- Class $k$ ka chance hai

$$p_k = \frac{\exp(s \, z_k)}{\sum_{j} \exp(s \, z_j)}$$

- Sample ka loss $-\log p_y$ hai.

Batch loss $L$ `m` samples ka **mean** hai. Sahi class ke liye $e_k = p_k - 1$ aur baaki ke liye $e_k = p_k$ lekar:

$$\frac{\partial L}{\partial z_k} = \frac{s \, e_k}{m} \qquad \frac{\partial L}{\partial u} = \frac{1}{m} \cdot \frac{\exp(u)}{1 + \exp(u)} \cdot \sum_{k} e_k \, z_k$$

$L$, `Z` ke slopes (shape `(m, K)`) aur `u` ke slopes (shape `(m,)`) return karo. Formulas sahi hain, aur jawab **har** allowed input par unki asli value se milna chahiye. Inputs ko mat badalna.

**Log kya dekhte hain.** Sainkdon steps tak numbers ek slow exact check se milte hain. Phir ek sample apne batch ka loss `inf` ya `nan` bana deta hai, aur har weight `nan` ho jaata hai. Chhota learning rate bas use taalta hai. Scores ko ek sabse badi value par kaatne se `nan` gaya, lekin bahut galat samples ka loss phir bahut kam aaya.

**Dhoondho kya galat hai aur `loss_and_slopes` theek karo.**
