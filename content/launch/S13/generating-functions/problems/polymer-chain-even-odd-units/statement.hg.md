Chemist Meera ek polymer chain banati hai. Chain me ek line me `n` jagah hain, aur har jagah par ek unit lagta hai. Uske paas unit types ke teen group hain:

- `a` **paired** types: inme se har type even baar lagna chahiye (0 baar bhi chalega);
- `b` **single** types: inme se har type odd baar lagna chahiye;
- `c` **free** types: inme se har type kitni bhi baar lag sakta hai.

Saare `a + b + c` types ek dusre se alag hain. Ek hi type ke units bilkul ek jaise dikhte hain.

**Theek `n` units wali kitni alag chains saare niyam maanti hain, ye ginti modulo `998244353` batao.** Do chains alag hain agar kisi jagah par type alag ho. Dusre sire se padhi hui chain alag chain hai, jab tak types ki line wahi na ho.

Function `countChains(n, a, b, c)` likho (Python aur C me: `count_chains`) jo ye ginti lautaye.
