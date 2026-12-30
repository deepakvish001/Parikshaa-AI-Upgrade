**Ek state ke citizen portal ke liye class `Gateway` likho jo tay kare ki request kis service ko jaayegi, ya use saaf mana kar de.**

Program ek `Gateway(routes)` banata hai. `routes` `(prefix, methods, service)` ki list hai, jaise `("/land/records", ["GET", "PUT"], "patwari")`. Phir wo har request ke liye `answer(method, path)` call karta hai, aur tum ek string lautate ho.

**Path padhna.** Pehle `?` se aage ka sab kuch hata do. Baaki slashes ke beech ke parts ki list hai: `/land/records` ke parts `land` aur `records` hain. Aakhir ka `/` kuch nahi badalta, na request me na prefix me. Akele `/` ke 0 parts hain. Bade aur chhote letters alag maane jaate hain.

**Kaunsa route path ko cover karta hai.** Prefix tab path ko cover karta hai jab uske saare parts, usi kram me, path ke pehle parts hon. Har part poora match hona chahiye: prefix `/bill` paths `/bill` aur `/bill/pay` ko cover karta hai, `/billing` ko nahi. Prefix `/` har path ko cover karta hai.

**Jawab.**

1. Agar koi prefix path ko cover nahi karta, to `404` lautao.
2. Warna path ko cover karne wale prefixes me se sirf wahi maana jaata hai jiske parts sabse zyada hain. Yahi prefix kai routes ka ho sakta hai; wo sab saath maane jaate hain.
3. Agar inme se koi route method ko list karta hai, to `to <service>` lautao.
4. Agar koi nahi karta, to `405` lautao aur uske baad in routes ke saare methods, alphabetical kram me, beech me space ke saath: `405 GET PUT`. Chhote prefix par wapas mat jao, chaahe wo us method ko list karta ho.

Same prefix wale saare routes me milakar koi method ek se zyada baar nahi aata.

**Java, C++ aur JavaScript me.**

- Java: `routes` ek `List<Route>` hai, jisme `route.prefix()`, `route.methods()` (ek `List<String>`) aur `route.service()` hain.
- C++: `routes` ek `vector<Route>` hai, jisme `route.prefix`, `route.methods` (ek `vector<string>`) aur `route.service` hain.
- JavaScript: `routes` ek array hai, jiska har item array `[prefix, methods, service]` hai, aur `methods` strings ka array hai.
