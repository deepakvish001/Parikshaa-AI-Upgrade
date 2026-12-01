Howrah station ki canteen me bade group order ka bill counters par baithe clerks ki ek line nikaalti hai. Bill formula ka har **operation** (ek `+`, `-`, `*`, `/`, `^`, ya ek unary minus) ek clerk ka ek kaam hai. Saare clerks ek saath kaam karte hain, **rounds** me: ek round me har wo kaam jiske inputs pehle se pata hain, saath-saath hota hai. Ek letter (menu ka ek daam) round 1 se pehle pata hota hai.

Jaise, `a+b*c` ko 2 rounds chahiye: round 1 me `b*c`, phir round 2 me `+`. Aur `(a+b)*(c-d)` ko bhi 2 rounds chahiye, kyunki `a+b` aur `c-d` round 1 me saath hote hain.

Formula normal infix me likha hai:

- operands akele lowercase letters hain;
- binary operators `+ - * / ^` hain;
- ek `-` **unary minus** hai jab wo wahan khada ho jahan operand shuru hona chahiye: bilkul shuru me, `(` ke theek baad, ya kisi aur operator ke theek baad (doosre unary minus ke baad bhi). Unary minus bhi ek kaam hai;
- kaam ka order: pehle `^`, phir unary minus, phir `*` aur `/`, phir `+` aur `-`. To `-a^b` ka matlab `-(a^b)`, `-a*b` ka matlab `(-a)*b`, aur `a*-b` ka matlab `a*(-b)`;
- `+ - * /` left se right group hote hain; `^` right se left: `a^b^c` ka matlab `a^(b^c)`;
- brackets hamesha ki tarah group karte hain.

Tumhe `t` formulas milte hain. **Har formula ke liye print karo ki clerks ko kitne rounds chahiye.** Jo formula ek akela letter hai use `0` rounds chahiye.

Ek function `countRounds(s)` likho (Python aur C me: `count_rounds`) jo ek formula ke rounds lautaye. Formulas lambe aur das hazaaron levels gehre nested ho sakte hain, isliye recursion mat use karo: stacks use karo.
