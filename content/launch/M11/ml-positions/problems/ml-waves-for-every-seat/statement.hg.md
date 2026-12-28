Attention ko apne aap shabdon ka order nahi pata: "dog bites man" aur "man bites dog" uske liye ek jaise hain. Isliye text ki har jagah ko numbers ki apni row milti hai, aur wo row shabd ke vector mein jodi jaati hai. Yahan tum ye rows bina kisi training ke, sirf leharon se banaoge.

Shabd ki jagah ko uski **seat** `p` kaho. Ek row mein `d` columns hain, aur `d` **even** hai. Columns jodon mein chalte hain, `k = 0, 1, ..., d/2 - 1`. Joda `k` ek hi angle ka sine aur cosine rakhta hai:

$$T_{p,\,2k} = \sin\left(\frac{p}{base^{2k/d}}\right) \qquad T_{p,\,2k+1} = \cos\left(\frac{p}{base^{2k/d}}\right)$$

Yaani columns 0, 2, 4, ... sine hain, columns 1, 3, 5, ... cosine hain, aur har agla joda aur dheere lehraata hai. Angles radians mein hain.

**`seat_waves(n, d, start, base)` likho.** `(n, d)` shape ka float64 array return karo: pehli row seat `start` ki, agli seat `start + 1` ki, aise kul `n` seats. Seats 0 se ginte hain, aur `start` das lakh tak ho sakta hai, isliye poora kaam float64 mein karo.

Function ke aas paas ka program cases padhta hai aur table print karta hai.
