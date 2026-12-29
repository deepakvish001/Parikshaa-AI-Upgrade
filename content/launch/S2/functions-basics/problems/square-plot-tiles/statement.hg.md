`a` metre side wale square plot ko `1` by `1` metre ki `a × a` tiles chahiye. Side `10^9` tak ho sakti hai. Tumhe square plots ke `t` pairs milte hain. **Har pair ke liye dono plots ki kul tiles print karo.**

Ek function `square(x)` likho jo `x × x` lautaye, aur har plot ke liye use ek baar use karo. Jawab `2·10^18` tak bada ho sakta hai, jo 32-bit `int` me nahi aata. Isliye `square` ko **64-bit** value lautani hogi: C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`.

Dono sides kam se kam `1` hain, isliye jawab kabhi zero nahi hota.
