Ek cab app ki home feed offer cards ek ke neeche ek dikhati hai, `P` jagahon par. Kal ka kram aaj ke clicks se banta hai. Par rider upar ko neeche se kahin zyada dekhte hain, isliye jo card upar rakha gaya use clicks upar hone ki wajah se milte hain, aur wo wahin tika rehta hai.

Team ye maanti hai: click ka chance (us **jagah** ko rider kitna dekhte hain) guna (wo **card** unhe kitna pasand hai). Jagah 1 ka look 1 maana gaya hai.

**Swap test.** Har do padosi jagahon $k$ aur $k+1$ ke liye wahi cards dono par barabar baar dikhaye gaye. `up[k-1]` jagah $k$ par unke clicks hain aur `down[k-1]` jagah $k+1$ par. Jagah $k+1$ jagah $k$ se kitni kam dekhi jaati hai, iska andaza in do gintiyon ka ratio hai, **dono mein 1** jodne ke baad. Isse har jagah ka look $\theta_k$ milta hai.

**Log.** Row $i$ kehti hai ki `card[i]` `place[i]` par dikhaya gaya (1 se ginti), aur `click[i]` 1 ya 0 hai.

Har card ko do scores do:

- `plain`: uske clicks bhaag jitni baar wo dikha.
- `fair`: wahi, par har click 1 ki jagah $\min(\text{cap}, 1/\theta_{\text{place}})$ gina jaata hai. Jis jagah ko kam rider dekhte hain wahan ka click zyada batata hai, par `cap` se zyada kabhi nahi.

Jo card **kabhi nahi dikha** use dikhaye gaye saare cards ke scores ka seedha average milta hai (ek baar `plain` se, ek baar `fair` se). Phir har score ko 9 decimals tak round karo aur aage yahi rounded scores lo.

Har tarah ke score ke liye kal ki feed sabse bade scores wale `P` cards hain, sabse achha pehle; barabar score par chhota card number pehle. Feed ka **worth** ek poore view se ummeed kiye gaye clicks hain, agar `fair` scores sach hain: saari jagahon par $\theta_k$ guna wahan ke card ka `fair` score, ka sum.

**`next_feed(up, down, m, card, place, click, cap)` likho**, jahan `m` cards ki ginti hai, number 0 se. `(looks, plain_feed, fair_feed, plain_worth, fair_worth)` return karo: `P` looks, cards ki do lists aur unke worth.
