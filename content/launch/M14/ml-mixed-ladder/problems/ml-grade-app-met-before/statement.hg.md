Grade model apne training wale students ko yaad rakh sakta hai. Saari checked sheets par aur sirf naye students par accuracy naapo.

**`honest_check(built_ids, sheet_ids, truth, guess)` likho.** `built_ids`: har purani (training) sheet ka student number; repeat ho sakta hai. Baaki teen length `n` ke 1-D arrays hain: har checked sheet ka student number, asli grade aur guess kiya grade (whole numbers).

**Teen numbers return karo:**

1. checked **sheets** ka wo share jinka student `built_ids` mein hai;
2. saari checked sheets par sahi guesses ka share;
3. un checked sheets par sahi guesses ka share jinka student `built_ids` mein **nahi** hai, aisi koi sheet na ho to `-1`.

Ek student ki kai checked sheets ho sakti hain; har sheet ek baar gini jaati hai. Inputs ko mat badalna.
