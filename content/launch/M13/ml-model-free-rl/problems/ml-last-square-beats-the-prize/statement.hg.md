Meera ka Ludo helper practice rounds ke log se seekhta hai. Wo `(S, A)` shape ki score table `Q` rakhta hai: jab aage wala token khaane `s` par ho, to token `a` chalana kitna achha hai? Table zero se shuru hoti hai. Poora log `passes` baar padha jaata hai, hamesha pehli row se aakhri tak, aur har row ek score ko **turant** badalti hai, isliye baad ki rows ko wo dikhta hai.

**Starter ka program toota hua hai.** Meera ke test mein ek hi prize hai, ghar pahunchne ke 10 points. Phir bhi ghar se theek pehle wale khaane ka score 10 se zyada ho jaata hai, aur log jitni zyada baar padho, utna upar chadhta hai. Koi score un saare points se zyada ka nahi ho sakta jo abhi aane baaki hain.

Log ki row `(s, a, r, z, flag)` hai: khaane `s` par token `a` chalaya gaya, `r` points mile (token kat jaaye to negative), aur `z` wo khaana hai jo uske baad likha gaya.

- `flag = 0`: round chal raha hai, aur aage wala token `z` par hai.
- `flag = 1`: ek token ghar pahunch gaya aur round **khatam**. Likhne wale ne agla round laga diya hai, isliye `z` us naye round ka pehla khaana hai.
- `flag = 2`: ghanti baj gayi aur practice round ke **beech mein ruk gayi**. Aage wala token `z` par hai, aur round wahan se aage chal sakta tha.

Score ka matlab hona chahiye: is move ke points, aur $\gamma$ guna wo points jo **usi round mein** best moves se abhi bhi jeete ja sakte hain. Ek row score ko us number ki taraf $\alpha$ hissa le jaati hai, jo abhi ki table se nikala jaata hai. 0 se `S - 1` tak har khaana aam khaana hai; ghar ka koi number nahi hai.

**`scores_from_log(log, S, A, passes, alpha, gamma)` theek karo.** `log` shape `(n, 5)` ka integer array hai. Table return karo.
