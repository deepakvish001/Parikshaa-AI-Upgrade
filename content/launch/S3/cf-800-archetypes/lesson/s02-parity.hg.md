**Parity** ka matlab hai odd ya even. Kai 800 problems ek operation dete hain aur poochte hain: "kya tum is goal tak pahunch sakte ho?" Ek **invariant** dhoondho, yaani kuch aisa jo operation kabhi nahi badalta. Agar start aur goal isme alag hain, to jawab NO hai.

Parity sabse aam invariant hai:

| Operation | Asar | Kya kabhi nahi badalta |
|---|---|---|
| 1 number me 2 jodo | wo 2 se badhta hai | wo number odd hai ya nahi |
| 2 lamps flip karo | jalte lamps ki ginti −2, 0 ya +2 badalti hai | jalti ginti odd hai ya nahi |
| 2 numbers ke beech 1 unit khiskao | sum 0 se badalta hai | sum |

Invariant NO prove karta hai. YES ke liye goal tak pahunchne ka raasta chahiye, aksar left se right ek sweep.

> **Note:** C++ aur Java dono me `-3 % 2` ka jawab `-1` hai, `1` nahi. Jab numbers negative ho sakte hain, "odd" ko `x % 2 != 0` se test karo, kabhi `x % 2 == 1` se nahi.

**Khud se poochne wala pehla sawaal:** "1 operation sum ke saath, kisi ginti ke saath, ya odd aur even ke saath kya karta hai?"
