Farming game **Khet Kingdom** me Harsh ke paas square plots ke kai jode hain. Game me plot bahut bada ho sakta hai: ek side `10^9` metre tak ho sakti hai.

Harsh ek jode ke dono plots ko poori tarah tiles se dhakna chahta hai. Har tile `1` by `1` metre ka square hai. Side `a` wale square plot ko `a × a` tiles chahiye.

Tumhe plots ke `t` jode milte hain. **Har jode ke liye dono plots ki kul tiles ki ginti print karo.**

Ek function `square(x)` likho jo `x × x` lautaye, aur har plot ke liye use ek baar use karo. Jawab `2·10^18` tak bada ho sakta hai, jo 32-bit `int` me nahi aata. Isliye `square` ko **64-bit** value lautani hogi: C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`.

Dono sides kam se kam `1` hain, isliye jawab kabhi zero nahi hota.
