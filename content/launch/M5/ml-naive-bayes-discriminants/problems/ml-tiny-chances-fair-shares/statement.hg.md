Har class ka hissa nikaalo jab chances ke products float ke liye bahut chhote hon (seedha product har class ke liye `0` ban jaata hai).

Tumhe har class $c$ ka prior $\pi_c$ (padhne se pehle ka chance) aur har class $c$ aur word jagah $j$ ke chances $q_{c,j}$ milte hain. Class $c$ ka weight $W_c$, $\pi_c$ guna uski row ke saare chances hai. Uska hissa hai

$$r_c = \frac{W_c}{\sum_{k} W_k}$$

**`class_shares(prior, P)` likho.** `prior` ka shape `(K,)` aur `P` ka `(K, F)` hai. **`K` hisse aur total weight ka natural log**, $\log \sum_{k} W_k$, **return karo**. Har $W_c$ float ke liye bahut chhota ho tab bhi dono sahi hone chahiye.

Prior ya chance theek `0` ho sakta hai. Tab us class ka weight 0 aur hissa 0. **Har** class ka weight 0 ho to priors ko bina badle hisse ke roop mein, aur log ki jagah `-inf` return karo. Inputs mat badalna.
