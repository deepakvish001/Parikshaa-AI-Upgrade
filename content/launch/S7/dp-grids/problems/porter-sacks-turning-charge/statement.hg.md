Grid me sabse sasta path nikaalo, jab har disha badalne ka alag kharch lagta hai.

Grid me `n` rows aur `m` columns ke squares hain. Ek thela-gaadi upar-baayein square se shuru hoti hai aur neeche-daayein square tak pahunchni hai, ek baar me ek square **right** ya **down**.

- Path ke har square ki, dono siron samet, ek bheed ki cost hai jo deni padti hai.
- **Har baar jab disha badalti hai**, right se down ya down se right, `turn` bhi dena padta hai. Pehla step turn nahi ginta.

**Poore raaste ki sabse chhoti total cost return karo.**

Function `cheapestCarry(crowd, turn)` likho (Python aur C me: `cheapest_carry`) jo wo cost lautaye.
