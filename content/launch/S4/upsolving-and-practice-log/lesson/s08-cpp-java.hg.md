Is chapter ki aadatein dono languages me same hain. Farq is me hai ki tum apni **snippet library** kaise rakhte ho: code ke wo chhote tukde jinhe tum ek baar debug kar chuke ho, taaki ghadi ke neeche unhe kabhi shuru se na likhna pade.

Niyam: **har upsolve ke baad poochho "kaun sa tukda maine dheere ya galat likha?", aur uska theek version ek chhote test ke saath library me daalo.** Achhe ummeedwar: closed binary-search template, fast input, rounding wala division, prefix-sum builder, modular power.

| | C++ | Java |
|---|---|---|
| snippet ka roop | header jaisa: `snippets/div.h` jaisi file me free functions, `main` ke upar paste | ek chhoti `static final class`, jaise `Div`, `Main` ke andar paste |
| chhota test | ek `main` jo fixed cases chalata hai aur ok ya FAIL print karta hai | usi class ke andar ek `static int test(...)` method |
| naam | wo naam mat lo jo `std` me pehle se hain, jaise `gcd`, `lcm` aur `count`: `div_floor` lo | koi takraav nahi: `Div.floor` apni class me rehta hai |
| pehle built-in use karo | `std::gcd` aur `std::lcm` (C++17), `__builtin_popcountll` | `Math.floorDiv`, `Math.floorMod`; `Math.ceilDiv` sirf Java 18 se |

Neeche ke programs aisi library ka 1 snippet hain, uske test ke saath. Ye ek upsolve ke baad joda gaya jahan `-7 / 2` ne -3 diya aur jawab ko -4 chahiye tha: C++ aur Java dono division ko 0 ki taraf round karte hain, to negative values par dhyaan chahiye. Dono versions same 9 lines print karte hain.

3 niyam library ko kaam ka rakhte hain:

- **1 snippet, 1 test.** Jab snippet badlo, agle contest se pehle uska test chalao.
- **Chhota aur saada.** Jo snippet 10 second me padh na sako, us par contest me bharosa nahi karoge.
- **Batao ki ye kyun hai.** 1 comment line: ye kaun sa bug rokta hai. Wo line tumhare code me rehne wali mistake-log row hai.
