Weavers cooperative ke store-room me ek lambi shelf par `n` sarees hain. Position `i` ki saree ka shade code `shade[i]` hai.

Ek shaadi ke liye do bundles **twins** hone chahiye. Bundle matlab shelf ke ek hisse ki saari sarees. Twins me har shade ki sarees ki ginti same hoti hai. Sarees ka order maayne nahi rakhta.

Tumhe `q` checks diye gaye hain. Har check do hisse batata hai, `l1..r1` aur `l2..r2`. Hisse overlap kar sakte hain aur unki length alag ho sakti hai.

**Har check ke liye wo sabse chhota shade code dhoondo jiski sarees ki ginti dono hisson me alag hai. Wo code batao, aur pehle hisse ki ginti minus doosre ki ginti. Agar hisse twins hain to `0 0` batao.**

Function `firstMismatch(n, shade, checks)` likho (Python aur C me: `first_mismatch`) jo har check ke liye ek pair lautaye.
