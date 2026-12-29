`scores_from_log(log, S, A, passes, alpha, gamma)` theek karo, jo log par Q-learning karta hai. Ye toota hua hai: ghar pahunchne par sirf 10 points ka prize hai, phir bhi ghar se pehle wale khaane ka score 10 se zyada hai, aur passes badhane par aur chadhta hai. Koi score aage aane wale saare points se zyada nahi ho sakta.

Table `Q` `(S, A)` zero se shuru. Poora log `passes` baar padha jaata hai, pehli row se aakhri tak; har row ek score **turant** badalti hai, taaki agli rows use dekhein.

Row `(s, a, r, z, flag)` hai: khaane `s` par goti `a` chali, `r` points mile (goti katne par negative), aur `z` agla likha khaana.

- `flag = 0`: round chal raha hai, leader `z` par.
- `flag = 1`: goti ghar pahunchi, round **khatam**; `z` naye round ka pehla khaana hai.
- `flag = 2`: practice round ke **beech mein ruki**; leader `z` par, round aage chal sakta tha.

Score ka matlab: is move ke points, plus $\gamma$ guna wo points jo best moves se **usi round** mein abhi jeete ja sakte hain. Row score ko us number ki taraf $\alpha$ hissa le jaati hai, table jaisi hai waisi se. 0 se `S - 1` ka har khaana aam hai; ghar ka koi number nahi.

`log` integer array `(n, 5)` hai. **Table return karo.**
