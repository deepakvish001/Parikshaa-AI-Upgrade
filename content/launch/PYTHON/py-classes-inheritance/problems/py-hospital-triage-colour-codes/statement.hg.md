Hospital ke patient colour codes ko enumeration ki tarah likho.

**`Triage` ko enumeration ki tarah likho**, members `RED`, `YELLOW`, `GREEN`, `BLUE`, isi order me, values 1 se 4 (codes 1, 2, 3, 4). `RED` sabse urgent hai.

- `CRITICAL` `RED` ka doosra naam hai, paanchvan colour nahi.
- `member.step_up()` ek step zyada urgent colour return karta hai. `RED` `RED` hi rehta hai.

Aas paas ka program `Triage[name]`, `Triage(code)`, `Triage` par loop aur members ko dictionary keys ki tarah use karta hai.
