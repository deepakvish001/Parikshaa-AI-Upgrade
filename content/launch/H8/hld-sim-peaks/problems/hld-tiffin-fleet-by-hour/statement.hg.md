**Plan karo ki ek tiffin ordering app din ke har ghante me kitne servers kiraye par le.** `plan(need)` likho. Wo 24 poore numbers ki list lautata hai. Agar ek bhi plan aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Is list ko hum `fleet` kehte hain: `fleet[h]` batata hai ki ghante `h` me, 0 se 23 tak, kitne servers kiraye par hain. **Har din ek jaisa hai**, isliye ghante 0 se pehle ghanta 23 aata hai.

`need` ek dict hai:

- `orders`: 24 numbers, har ghante me har second ki requests;
- `server_rps`: ek server har second kitni requests le sakta hai;
- `delay`: naye server ka paisa pehle ghante se lagta hai, par requests lene se pehle wo `delay` ghante tak menus load karta hai;
- `most_new`, `most`, `price`, `budget`: neeche dekho.

Simulator har ghante `h` ke liye aise chalta hai:

1. **Ready servers.** `ready[h]` ghante `h` aur usse pehle ke `delay` ghanton ki sabse chhoti fleet hai. Ye ghante aadhi raat ke peeche bhi jaate hain: `delay` 2 ho to `ready[0]`, yaani `fleet[22]`, `fleet[23]` aur `fleet[0]` me sabse chhota.
2. **Load.** Ready servers `orders[h]` ko barabar baantte hain.
3. **Bill.** Saare `fleet[h]` servers ka paisa lagta hai: `fleet[h] * price`.

Plan tab tikta hai jab ye chaaron sach hon:

- `load`: har ghante me `orders[h]` zyada se zyada `ready[h] * server_rps` ka 70% ho;
- `starts`: har ghante me `fleet[h] - fleet[h - 1]` zyada se zyada `most_new` ho, ghante 23 se ghante 0 par bhi. Ek ghante me kitne bhi servers wapas kiye ja sakte hain;
- `most`: kisi ghante me `most` se zyada servers na hon;
- `cost`: 24 ghanton ka bill zyada se zyada `budget` ho.

List ka har number 1 se 500 tak hai. **Jo bhi plan tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho, jahan `design` ki jagah `fleet` do.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. 24 numbers ka `long[]` (Java) ya `vector<long long>` (C++) lautao, ya jab koi plan na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. 24 numbers ka array ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
