Sports day par Meera ma'am house points ek purane calculator par rakhti hain jo **postfix** me kaam karta hai. Postfix me operator apne do operands ke baad aata hai: `8 3 -` ka matlab `8 - 3`, aur `2 + 3 * 4` ko `2 3 4 * +` likhte hain. Brackets nahi hote; tokens ka order tay karta hai ki pehle kya nikalega.

Postfix evaluate karne ke liye tokens ko baayen se daayen numbers ke stack ke saath padho:

- number stack par push hota hai;
- operator upar wala number `b` pop karta hai, phir agla number `a`, aur `a op b` push karta hai.

Aakhir me stack par theek ek number bachta hai. Wahi value hai.

Tumhe `t` expressions milte hain. Har token ya to ek number hai ya `+`, `-`, `*` me se ek. **Har expression ki value print karo.**

Ek function `evaluatePostfix(tokens)` likho (Python aur C me: `evaluate_postfix`) jo ek expression ki value lautaye.

Order par dhyan do: `10 3 -` me value `7` hai, `-7` nahi. Input ke numbers chhote hain, par stack ki values `10^18` jitni badi ho sakti hain, isliye 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
