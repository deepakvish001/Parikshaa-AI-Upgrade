**3 niyam.** Kisi bhi integers a aur b aur kisi bhi M ≥ 1 ke liye:

- (a + b) mod M = ((a mod M) + (b mod M)) mod M
- (a − b) mod M = ((a mod M) − (b mod M)) mod M, 0..M − 1 ki value ki tarah padho
- (a · b) mod M = ((a mod M) · (b mod M)) mod M

Ye sahi kyun hain? a = qM + r aur b = sM + t likho, jahan r aur t remainders hain. Tab a + b = (q + s)M + (r + t), aur M ka multiple remainder nahi badalta. Product ke liye, a · b = (qsM + qt + rs)M + r · t: phir se M ka multiple plus r · t. To sirf remainders maayne rakhte hain, aur tum **kisi bhi step par, jitna jaldi chaho, reduce kar sakte ho**.

Isse is chapter ki 1 aadat milti hai: **har stored value ko 0..M − 1 me rakho, aur har `+`, `-` ya `*` ke turant baad reduce karo.**

**M = 10^9+7 ke liye products safe kyun hain.** Agar a aur b dono 0..M − 1 me hain, to a · b < M^2, lagbhag 1.0 · 10^18. Ye `long long` ki limit 9.22 · 10^18 se neeche hai. c < M ke saath a · b + c bhi fit hota hai, aur a · b + c · d bhi, 2.1 · 10^18 se neeche. Par mod se pehle aise 10 products jode to fit nahi hote: wo 10^19 tak hai. Aur 3 values ka product, a · b · c, 10^27 tak pahunch sakta hai. **`a * b % MOD * c % MOD` likho**, kabhi `a * b * c % MOD` nahi.

**Pehle input reduce karo.** Inputs M se bade ho sakte hain. Agar x 10^18 tak hai aur y < M, to `x * y` 10^27 tak pahunch sakta hai aur `%` chalne se pehle overflow ho jaata hai. x padhte hi ek baar `x % MOD` le lo. Jaise, 10^18 mod (10^9+7) 49 hai, to (10^18 · 10^18) mod M bas 49 · 49 = 2401 hai. Hal kiya udaharan 1 dono numbers print karta hai.

**MOD ko integer ki tarah likho.** C++ me `const long long MOD = 1000000007;` aur Java me `static final long MOD = 1000000007L;` use karo. `1e9 + 7` ek `double` hai. Yahan wo sanyog se exact hai, par C++ me integers ke liye `x % (1e9 + 7)` compile nahi hota, aur `1e18 + 1` jaisa literal `double` me exact nahi rehta. Digits likho.

**Niyam kahan rukte hain.** Division ka koi niyam nahi: (a / b) mod M, (a mod M) / (b mod M) nahi hai. 6 / 3 = 2, par mod 5 me wo 1 / 3 hota, jo poora number bhi nahi. Division ko inverse chahiye, yahan se 4 sections aage. Compare karne ka bhi koi niyam nahi. Agar asli jawab 10^12 aur 7 hain, to unke remainders mod M 999993007 aur 7 hain, to "bada remainder" bade jawab ke baare me kuch nahi batata. Jab problem "sabse badi value, modulo M" maange, to asli values (ya unke logarithms) compare karo aur mod sirf print karne ke liye lo.
