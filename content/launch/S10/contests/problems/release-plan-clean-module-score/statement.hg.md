Commits ki queue ko releases me aise kaato ki score sabse bada ho.

- `n` commits tay kram me hain. Commit `i` module `a_i` ko chhoota hai.
- Har **release** kram me agle kuch commits leti hai, kam se kam 1 aur zyada se zyada `k`. Saare commits ship hone chahiye.
- Module release me **clean** hai agar us release ka **theek ek** commit use chhoota ho. Wahi module doosri release me phir clean ho sakta hai.
- Har release ka har clean module 1 point deta hai. Har release ka kharcha `p` points hai.
- Score kul points minus kul kharcha hai.

**Sabse bada mumkin score lautao.** Ye negative ho sakta hai.

Function `bestScore(n, k, p, a)` likho (Python aur C me: `best_score`).
