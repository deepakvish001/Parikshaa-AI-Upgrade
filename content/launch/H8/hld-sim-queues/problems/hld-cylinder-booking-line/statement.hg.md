**Gas cylinder agency ki phone booking design karo: batao kitne booking agents kaam karenge aur ek saath kitne callers queue me ho sakte hain.** `plan(need)` likho. Wo `{"workers": w, "queue_limit": q}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `calls[t]` minute `t` ke callers ki ginti hai. Queue shuru me khaali hai. Har minute me ye steps isi kram me hote hain:

1. **Aana.** Pichhle minutes ke bache hue callers queue me hi rehte hain, aur is minute ke callers unke peeche lagte jaate hain jab tak queue me `q` callers na ho jaayein. **Baaki mana kar diye jaate hain** aur dobara call nahi karte.
2. **Kaam.** Agents queue se pehle `w * per_worker` callers nikaalte hain, ya saare, agar kam hon.

Jo caller usi minute me nipat jaaye jisme usne call kiya, uska intezaar `0` minute hai; agle minute me nipte to `1`, aur aise hi aage. `calls` ke aakhri minute ke baad koi naya call nahi aata, aur minutes tab tak chalte hain jab tak queue khaali na ho jaaye.

Design tab tikta hai jab ye teeno sach hon:

- `refused`: mana kiye gaye callers din ke saare callers ke zyada se zyada `max_refused` percent hon (exact, bina rounding);
- `wait`: jo caller queue me laga wo `limit` minute se zyada na ruke;
- `cost`: `w * worker_price + q * line_price` zyada se zyada `budget` ho. Queue ki har jagah ek phone line hai jiske paise lagte hain, chahe kaam aaye ya nahi.

Ranges: `workers` 1 se 100, `queue_limit` 1 se 500, poore number. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.per_worker`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ workers, queue_limit }` ya `null` lautao.
- Java me design ke `queue_limit` ka naam `queueLimit` hai, aur `simulate` aur `report` `Simulator` ke andar hain.
