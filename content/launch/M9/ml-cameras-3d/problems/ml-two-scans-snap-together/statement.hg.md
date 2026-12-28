Ek drone parking lot ko do baar scan karta hai, subah aur shaam. Har scan 3-D points ki list hai. Shaam ka scan thoda ghooma aur khiska hua hai, kisi ko nahi pata kaunsa point kis ka hai, aur shaam ke kuch points aisi gaadiyan hain jo subah nahi thi. Shaam ke scan ko subah ke scan par bithao.

**Motion** ek 3 × 3 rotation matrix $R$ aur ek shift $t$ hai. Wo shaam ke scan ke point $p$ ko, **jaisa wo diya gaya tha**, $R\,p + t$ par le jaati hai. $R$ identity matrix aur $t = 0$ se shuru karo, aur ye round dohrao:

1. **Jodi.** Har shaam ke point ko abhi ki motion se hilao. Uska partner sabse paas wala subah ka point hai (barabari par chhota index). Kai points ka ek hi partner ho sakta hai.
2. **Chhaant.** Sirf `keep` jodiyan rakho jinki doori sabse kam hai (barabari par chhota shaam ka index).
3. **Jaanch.** Agar bilkul wahi shaam ke points unhi partners ke saath rakhe gaye jo pichhle round mein the, to yahin ruko. Pehla round kabhi nahi rukta.
4. **Fit.** Motion ki jagah rakhi hui jodiyon $(p, q)$ ki sabse achhi motion lo: wo $R$ aur $t$ jinka ye sum sabse chhota hai

$$\sum \|R\,p + t - q\|^2$$

Yahan $R$ asli rotation hona chahiye: uska determinant $1$ hai, kabhi $-1$ nahi, kyunki drone parking lot ko uski mirror image nahi bana sakta. Agar ye fit number `rounds` tha, to bhi ruko.

**`snap_scans(evening, morning, keep, rounds)` likho.** `evening` ki shape `(n, 3)` hai aur `morning` ki `(m, 3)`. Chaar cheezein return karo:

- aakhri fit ka `R`, shape `(3, 3)`, aur `t`, shape `(3,)`;
- kitne fit hue;
- error: aakhri fit mein istemal hui jodiyon par $\|R\,p + t - q\|^2$ ke mean ka root, usi fit se mili motion ke saath.

Scan poori tarah sapaat bhi ho sakta hai. Inputs ko mat badalna.
