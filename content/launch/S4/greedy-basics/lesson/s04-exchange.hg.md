"Mere examples par chal gaya" proof nahi hai. Greedy ko saabit karne ka standard tareeka **exchange argument** hai. Iske 4 steps hain:

1. **Koi bhi** best jawab lo, use O kaho. Tumhe nahi pata wo kaisa dikhta hai; koi baat nahi.
2. Wo pehli jagah dhoondho jahan O greedy ke jawab G se alag hai.
3. Wahan O ki choice ko G ki choice se **swap** karo, aur dikhao ki result ab bhi allowed hai aur **bura nahi** hua.
4. Dohraao. Har swap O ko G se 1 aur jagah par mila deta hai, to O G ban jaata hai, aur G best jitna accha hai.

**Activity selection, saabit.** Maan lo g wo talk hai jo sabse pehle khatam hoti hai. Koi bhi best schedule O lo aur o uski pehli talk ho. Kyunki g sabse pehle khatam hoti hai, `end(g) <= end(o)`. Ab o ko g se swap karo. O ki har doosri talk `end(o)` par ya uske baad shuru hoti hai, to wo `end(g)` par ya uske baad bhi shuru hoti hai: kuch clash nahi karta. Naye schedule me utni hi talks hain, to wo bhi best hai, aur usme g hai. Yahi greedy choice property hai. g ke baad, jo talks `end(g)` se pehle shuru hoti hain wo bekaar hain, aur baaki kam talks par wahi problem hai: optimal substructure. Wahi argument phir lagao, aur poora greedy schedule best hai.

**Ek aur roop: "stays ahead".** Dono schedules ko time ke order me number karo. Induction se, greedy ki i-th talk O ki i-th talk se baad me khatam nahi hoti: O apni agli talk jo bhi chune, greedy bhi use chun sakta tha, aur wo sabse pehle khatam hone wali chunta hai. To greedy O se pehle talks se khaali nahi hota, aur kam se kam utni hi leta hai.

**Padosiyon ke saath exchange.** Jo problems ek **order** ke baare me hain, unme 2 adjacent items swap karo. Ranchi ki ek ration shop ke counter par 6 customers ko `7 2 9 4 3 6` minutes chahiye. Har ek tab tak wait karta hai jab tak uska apna kaam na ho jaaye, aur humein **sabse kam total waiting** chahiye: finish times ka jod. Maan lo time a wala dheema customer time b wale tez customer ke theek pehle khada hai, to a > b, aur unse pehle ka kaam time T par khatam hota hai. Ab wo T + a aur T + a + b par khatam hote hain. Swap karne par wo T + b aur T + a + b par khatam hote hain. Aur koi nahi badalta, to total theek a − b se ghat-ta hai. Jis order me koi dheema customer kisi tez wale ke theek pehle ho, use behtar kiya ja sakta hai, to best order me aisa koi nahi: wo sorted hai, **shortest job first**.

Program har daave ko check karta hai: aane ka order 112 ka hai, pehle 2 customers (7 aur 2) ko swap karne se 107, yaani 5 = 7 − 2 ki kami, aur shortest first 2 + 5 + 9 + 15 + 22 + 31 = 84 ka hai, saare 720 orders me best. Sabse bura order 133 ka hai. Dhyaan do ki totals `long long` aur `long` use karte hain: har ek 10^9 minutes tak ke 10^5 customers ke saath jod 10^18 ke paar jaata hai.
