Shelf par `n` sarees hain, aur position `i` ki saree ka shade code `shade[i]` hai. `q` checks me se har ek do hisse batata hai, `l1..r1` aur `l2..r2`. **Har check ke liye wo sabse chhota shade code dhoondo jiski sarees ki ginti dono hisson me alag hai.** Wo code batao, aur pehle hisse ki ginti minus doosre ki ginti.

- Dono hisse **twins** hain jab har shade ki sarees dono me barabar hon. Tab `0 0` batao. Sarees ka order maayne nahi rakhta.
- Hisse overlap kar sakte hain aur unki length alag ho sakti hai.

Function `firstMismatch(n, shade, checks)` likho (Python aur C me: `first_mismatch`) jo har check ke liye ek pair lautaye.
