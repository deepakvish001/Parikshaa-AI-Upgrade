Nayi service steps mein live hoti hai, har step mein requests ka hissa badhta hai. Numbers par har nazar ke baad tay karo: roll back, agla step, ya aur dekhna.

**`watch_ramp(shares, total, base, bad, lift, a, b)` likho.**

- Nazar $i$ par kul `total[i]` requests thi, aur nayi service ko unme se $\lfloor \text{total}_i \cdot \text{share} / 100 \rfloor$ mili, jahan `share` abhi ke step ka percent hai.
- Nayi service ki requests poore release mein 1, 2, 3, … numbered hain. `bad` mein fail hone wali requests ke numbers hain (jin numbers tak pahunche hi nahi, unse farak nahi).
- Nazar $i$ par purani service `base[i]` chance se fail hui.

Do kahaniyan, har request apne aap fail hoti hai: **fine** matlab chance `base[i]`, **broken** matlab `lift · base[i]`.

**Score** (broken hone par jo dikha uska chance) / (fine hone par chance) ka natural log hai, **abhi ke step ki saari nazron** par. Har step mein 0 se shuru hota hai. Har nazar ke baad compare karo:

$$\text{high} = \log \frac{1 - b}{a}, \qquad \text{low} = \log \frac{b}{1 - a}$$

- score $\ge$ `high`: `ROLLBACK` ke saath ruko.
- score $\le$ `low`: step pass. Aakhri step ke baad `FINISH` ke saath ruko; warna agli nazar agle step mein hai, score phir 0.
- warna chalte raho. Nazrein khatam ho jaayein to jawab `WAIT`.

**`(verdict, look, step, sent, failed, score)` return karo**: kitni nazrein lagi, aakhir ka step, nayi service ko mili saari requests aur unme kitni fail hui (saare steps), aur aakhri score. `look` aur `step` 1 se gine jaate hain. Aakhri nazar par koi aisa step pass ho jo last nahi hai, to jawab `WAIT`, **naya** step aur score 0.
