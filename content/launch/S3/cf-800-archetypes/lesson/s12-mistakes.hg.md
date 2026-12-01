**"Pattern mil gaya to proof ki zaroorat nahi."** 5 cases, ya 40 bhi, par fit hone wala pattern galat ho sakta hai, aur judge ke paas wo case hai jahan wo toot-ta hai. 2 asli udaharan, dono kuch lines ke code se check karne me aasan:

- Dry run ka greedy sikka niyam n = 1 se 5 tak milta hai aur n = 6 par fail hota hai.
- n · n + n + 41, 0 se 39 tak har n ke liye prime hai. n = 40 par ye 1681 = 41 · 41 hai.

800 level par proof 2 ya 3 vaakya hai: "operation parity rakhta hai, to odd ginti kabhi 0 tak nahi pahunchti" (NO); "left se right sweep karo, har kadam 1 aur jagah theek karta hai" (YES); "koi bhi best jawab bina bura hue greedy wale me badla ja sakta hai" (greedy). Agar nahi likh pao, to apna tez version har chhote input par brute force ke saamne chalao. Iske 5 minute ek Wrong Answer se saste hain.

Aur galtiyan:

**"Sirf YES wale hisse me dhyan chahiye."** NO ko bhi wajah chahiye: ek invariant, ya bahut chhoti ginti.

**"Samples pass ho gaye, to corners theek hain."** Samples bhi chhote cases hain, 3 values par pattern check karne jaise. n = 1, saare barabar, aur sabse badi values khud test karo.
