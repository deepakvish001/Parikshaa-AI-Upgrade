Ek gaon ke trust ke paas B rupees ka scholarship fund hai. n students ne paise maange hain, student i ne a[i] rupees. Fund itna chhota hai ki sabko poora nahi de sakta, to trust ek **cap** x chunta hai, rupees ka ek poora number: student i ko `min(a[i], x)` milta hai. **0 se sabse badi maang tak wo sabse bada cap x print karo jisme kul payment zyada se zyada B ho.** Agar fund sabko poora de sakta hai, to wo khud sabse badi maang hai.

Input pehli line par n aur B, aur doosri par n maangein hain. 1 ≤ n ≤ 10^4, 1 ≤ a[i] ≤ 10^9 aur 0 ≤ B ≤ 10^14. 1 number print karo.

Maangein `500 120 300 450` aur B = 1000 ke liye `293` print karo. x = 293 par students ko 293, 120, 293 aur 293 milte hain, kul 999. x = 294 par kul 1002 hai, jo zyada hai. Maangein `800 1200 900` aur B = 5000 par sabko poora mil sakta hai, to `1200` print karo. B = 0 par cap `0` hai.

Ise lesson ke method se karo. Decision sawaal hai "kya cap x fund me fit hota hai?". Ye monotonic hai: bada cap kisi ko kam nahi deta, to jab x zyada dariyaadil ho jaaye, to har bada x bhi hai. `fits(x)` ko 1 pass ki tarah likho jo `long long` me `min(a[i], x)` jodta hai aur jaise hi total B paar kare false lautata hai. Phir `[0, max a[i]]` me x par last-true template chalao: x = 0 kuch nahi deta, to wo hamesha fit hota hai. Starter input padhta hai; 0 print karne wali line badlo.
