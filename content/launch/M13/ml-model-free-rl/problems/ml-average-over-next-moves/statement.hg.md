Log se Expected SARSA se card scores seekho, jahan har situation mein sirf kuch cards allowed hain.

**`learn_cards(allowed, log, alpha, gamma, eps)` likho.** `allowed[s, c]` 1 ya 0 hai (`R` situations, `C` cards, dono 0 se); har situation mein kam se kam ek card allowed hai. `log` integer array `(n, 4)` hai. Row `(s, c, r, z)`: situation `s` mein card `c` khela gaya, `r` points mile, aur ab table `z` mein hai; `z = -1` matlab game khatam.

Scores `Q[s, c]` zero se shuru. Abhi ke scores par habit $\pi(c \mid s)$ ye hai:

- `eps` hissa **saare allowed** cards mein barabar;
- `1 - eps` hissa **best** cards mein barabar: allowed cards jinka score sabse bade allowed score se `1e-9` ke andar ho;
- jo dono mein ho use dono hisse; jo allowed nahi uska chance 0.

Har row ke liye, us waqt ki table se:

$$\text{target} = r + \gamma \sum_{c'} \pi(c' \mid z) \, Q[z, c']$$

Game khatam ho to target $r$. Phir $Q[s, c] \leftarrow Q[s, c] + \alpha \, (\text{target} - Q[s, c])$; agli rows badlaav dekhti hain.

**Do arrays `(R, C)` return karo**: aakhri scores, aur unse banne wali habit.
