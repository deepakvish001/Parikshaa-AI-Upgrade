Feed mein upar wale cards ko sirf upar hone se zyada clicks milte hain. Is position bias ko estimate karo, card scores theek karo, aur kal ki `P` jagah wali feed banao.

**Model:** click ka chance = (**jagah** ka look) × (**card** ki pasand). Jagah 1 ka look 1 hai.

**`next_feed(up, down, m, card, place, click, cap)` likho.** Cards 0 se `m - 1` tak numbered hain.

- **Swap test.** `up[k-1]` aur `down[k-1]` jagah $k$ aur $k+1$ ke clicks hain, jab dono par same cards barabar baar dikhe. Dono mein **1 jodo**; unka ratio batata hai ki jagah $k+1$ ko jagah $k$ se kitna kam dekha jaata hai. Isse har jagah ka look $\theta_k$ milta hai.
- **Log.** Row $i$: `card[i]` jagah `place[i]` (1 se) par dikha, aur `click[i]` 1 ya 0 hai.
- `plain` score: card ke clicks / kitni baar dikha.
- `fair` score: wahi, par har click 1 ki jagah $\min(\text{cap}, 1/\theta_{\text{place}})$ gina jaata hai.
- Jo card **kabhi nahi dikha**, use dikhe hue cards ke scores ka seedha average milta hai (`plain` aur `fair` ke liye alag).
- Phir har score ko 9 decimals tak round karo aur wahi use karo.

Har tarah ke score ke liye feed sabse bade score wale `P` cards hai, best pehle; tie: chhota card number. Feed ki **worth** har jagah ke $\theta_k$ guna wahan ke card ke `fair` score ka jod hai.

**`(looks, plain_feed, fair_feed, plain_worth, fair_worth)` return karo**: `P` looks, do card lists aur unki worth.
