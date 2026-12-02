Ek cricket league round robin chalaati hai: n teams me se har team har doosri team se theek ek baar khelti hai. Team i `a[i]` fans laati hai, aur teams i aur j ke match ki bheed `a[i] * a[j]` hai. **Saare matches ki kul bheed mod 10^9 + 7 print karo.**

Input `n` hai (`1 ≤ n ≤ 2 · 10^5`), phir ek line me `n` numbers `a[i]` (`0 ≤ a[i] ≤ 10^9`). 1 number print karo. n = 1 par koi match nahi, isliye jawab 0 hai.

Code se pehle clues padho:

- **"har doosri team", n up to 2 · 10^5.** Saare pairs par double loop lagbhag 2 · 10^10 steps hai: bahut dheema. Har `a[j]` apne se pehle ki saari teams ke total se milta hai, isliye running total ke saath 1 pass kaafi hai.
- **"mod 10^9 + 7", 10^9 tak values.** `a[i] * a[j]` 2^31 - 1 se aage jaata hai, isliye `long long` ya `long` use karo. Running total ko bhi mod 10^9 + 7 rakho. 10^9 ki 3000 values ka running total 3 · 10^12 hai, aur 10^9 ke saath uska product 2^63 - 1 se aage jaata hai.

Sample `1 2 3 4` ke liye matches 2 + 3 + 4 + 6 + 8 + 12 = 35 dete hain.
