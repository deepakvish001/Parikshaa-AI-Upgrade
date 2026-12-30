**Passport photo jaanchne wali service ke workers design karo: batao kitne poore din chalenge, kitne extra ek chhoti shift ke liye aayenge, aur wo shift kab shuru hogi.** `plan(need)` likho. Wo `{"workers": w, "extra": e, "start": s}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. Din 10 minute ke slots me banta hai, ginti `0` se. `arrivals[t]` un photos ki ginti hai jo slot `t` me aati hain. Har slot me ye steps isi kram me hote hain:

1. **Aana.** Slot `t` ki photos queue ke ant me lagti hain.
2. **Kaam.** `w` workers har slot me hote hain. `e` extra workers sirf slot `s` se `s + shift - 1` tak hote hain. Us slot me maujood har worker zyada se zyada `per_worker` photos jaanchta hai, sabse purani pehle.
3. **Ginti.** Jo photo abhi bhi queue me hai uski umar `t` minus uske aane ka slot hai. Isi slot me aayi photo ki umar `0` hai.

Simulation `arrivals` ke aakhri slot ke baad khatam hota hai. `start` uske baad bhi ho sakta hai. Uske baad ke shift slots me kaam nahi hota, par shift ke poore paise lagte hain.

Design tab tikta hai jab ye chaaron sach hon:

- `oldest`: kisi ginti me kisi photo ki umar `limit` se zyada na ho;
- `closing`: aakhri slot ke baad queue khaali ho;
- `licences`: `w + e` zyada se zyada `licences` ho, `s` chahe jo bhi ho;
- `cost`: `w * worker_price + e * extra_price` zyada se zyada `budget` ho.

Ranges: `workers` 1 se 60, `extra` 0 se 60, `start` 0 se 47, poore number. `extra` 0 ho to `start` se kuch nahi badalta. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.per_worker`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ workers, extra, start }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
