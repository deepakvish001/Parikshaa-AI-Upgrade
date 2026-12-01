Itarsi Junction ka ticket counter roz apni kamaai likhta hai. `n` dinon ki kamaai, paise me, `a[1], a[2], ..., a[n]` hai.

Station master, Mrs. Bhatia, `q` sawaal poochhti hain. Har sawaal dinon ki ek range `l` se `r` aur ek number `k` deta hai. **Har sawaal ke liye, din `l` se `r` tak ki `k`-vi sabse badi kamaai print karo.** Un dinon ki kamaai sabse badi se neeche likho, dohraav samet; jawab wo hai jo jagah `k` par hai. To `k = 1` sabse badi maangta hai aur `k = r − l + 1` sabse chhoti.

Ek range me `20000` din ho sakte hain aur `50` tak sawaal hain. Har range sort karna chalta hai, par is samasya ka maksad ek tez auzaar hai: quickselect.

Do functions likho:

- `quickselect(b, idx)` (C me `quickselect(b, m, idx)`): wo item lautao jo `b` ko badhte kram me sort karne par index `idx` (0-based) par baithta. **Random** pivot aur `< v`, `== v` aur `> v` me three-way split use karo, aur sirf wo hissa rakho jisme `idx` hai. Hidden tests me aisi ranges hain jo sorted hain, ulti hain, aur sab barabar hain: fixed pivot ya two-way split un par time se bahar chala jaata hai.
- `kthLargest(a, l, r, k)` (Python aur C me: `kth_largest`): din `l..r` copy karo aur `quickselect` se unme se `k`-vi sabse badi lautao.
