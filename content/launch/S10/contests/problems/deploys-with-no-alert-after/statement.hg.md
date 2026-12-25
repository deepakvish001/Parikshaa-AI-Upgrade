Meera ki team har deploy aur har crash alert ka time minutes me likhti hai.

Time `t` wale alert ka **blame** us sabse aakhri deploy par jaata hai jo `t` par ya usse pehle hua, par sirf tab jab wo deploy zyada se zyada `w` minute purana ho, yaani `t - d ≤ w`. Warna alert ka blame kisi par nahi. Pehle deploy se pehle wale alert ka blame bhi kisi par nahi.

Deploy **shaant** hai agar us par kisi alert ka blame nahi.

**Shaant deploys ki ginti batao.** Deploy times badhte order me diye hain, alert times non-decreasing order me.

Function `safeDeploys(deploys, alerts, w)` likho (Python aur C me: `safe_deploys`) jo ye ginti lautaye.
