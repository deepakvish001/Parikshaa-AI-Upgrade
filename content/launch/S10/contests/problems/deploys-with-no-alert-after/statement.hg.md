Wo deploys gino jin par kisi crash alert ka blame nahi hai.

- Saare deploys aur alerts ke time minutes me diye hain.
- Time `t` wale alert ka **blame** `t` par ya usse pehle hue sabse aakhri deploy par jaata hai, par sirf tab jab wo deploy zyada se zyada `w` minute purana ho, yaani `t - d ≤ w`. Warna blame kisi par nahi. Pehle deploy se pehle wale alert ka blame bhi kisi par nahi.
- Deploy **shaant** hai agar us par kisi alert ka blame nahi.

**Shaant deploys ki ginti lautao.** Deploy times badhte order me hain, alert times non-decreasing order me.

Function `safeDeploys(deploys, alerts, w)` likho (Python aur C me: `safe_deploys`).
